import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/database'
import { isSupabaseConfigured } from '@/lib/mock/data'

type Log = Database['public']['Tables']['logs']['Row']

export interface WeeklyAggregation {
  week_start: string
  week_end: string
  total_value: number
  log_count: number
}

export interface GoalProgress {
  total_value: number
  target_value: number | null
  percentage: number
  weekly_aggregations: WeeklyAggregation[]
}

function getWeekStart(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Monday as week start
  return new Date(d.setDate(diff))
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export async function getGoalProgress(goalId: string): Promise<GoalProgress> {
  if (!isSupabaseConfigured()) {
    const { getMockGoalProgress } = await import('@/lib/mock/analytics')
    return getMockGoalProgress(goalId)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // Get goal to check target
  const { data: goal, error: goalError } = await supabase
    .from('goals')
    .select('target_value')
    .eq('id', goalId)
    .eq('user_id', user.id)
    .single()

  if (goalError || !goal) {
    throw new Error('Goal not found')
  }

  // Get all logs
  const { data: logs, error: logsError } = await supabase
    .from('logs')
    .select('value, log_date')
    .eq('goal_id', goalId)
    .eq('user_id', user.id)
    .order('log_date', { ascending: true })

  if (logsError) {
    throw logsError
  }

  const logArray = (logs || []) as Pick<Log, 'value' | 'log_date'>[]

  // Calculate total
  const total_value = logArray.reduce((sum, log) => sum + Number(log.value), 0)

  // Aggregate by week
  const weekMap = new Map<string, { total: number; count: number; dates: string[] }>()

  for (const log of logArray) {
    const logDate = new Date(log.log_date)
    const weekStart = getWeekStart(logDate)
    const weekKey = formatDate(weekStart)
    
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)
    
    if (!weekMap.has(weekKey)) {
      weekMap.set(weekKey, { total: 0, count: 0, dates: [] })
    }
    
    const week = weekMap.get(weekKey)!
    week.total += Number(log.value)
    week.count += 1
    if (!week.dates.includes(log.log_date)) {
      week.dates.push(log.log_date)
    }
  }

  // Convert to array and format
  const weekly_aggregations: WeeklyAggregation[] = Array.from(weekMap.entries())
    .map(([weekStartStr, data]) => {
      const weekStart = new Date(weekStartStr)
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekEnd.getDate() + 6)
      
      return {
        week_start: weekStartStr,
        week_end: formatDate(weekEnd),
        total_value: data.total,
        log_count: data.count,
      }
    })
    .sort((a, b) => a.week_start.localeCompare(b.week_start))

  // Calculate percentage
  const target_value = goal.target_value ? Number(goal.target_value) : null
  const percentage = target_value && target_value > 0
    ? Math.min((total_value / target_value) * 100, 100)
    : 0

  return {
    total_value,
    target_value,
    percentage,
    weekly_aggregations,
  }
}

