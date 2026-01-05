import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/database'
import { isSupabaseConfigured, getMockGoals, getMockLogsByGoalId, MOCK_USER } from '@/lib/mock/data'

type Log = Database['public']['Tables']['logs']['Row']
type Goal = Database['public']['Tables']['goals']['Row']

export interface DashboardData {
  weekly_total: number
  weekly_log_count: number
  goals: Goal[]
  recent_logs: Array<Log & { goal_title: string }>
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

export async function getDashboardData(): Promise<DashboardData> {
  if (!isSupabaseConfigured()) {
    const goals = getMockGoals()
    const { getAllMockLogs } = await import('@/lib/mock/data')
    const allLogs = getAllMockLogs()
    
    const today = new Date()
    const weekStart = getWeekStart(today)
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)
    const weekStartStr = formatDate(weekStart)
    const weekEndStr = formatDate(weekEnd)

    const weeklyLogs = allLogs.filter(log => 
      log.log_date >= weekStartStr && log.log_date <= weekEndStr
    )
    const weekly_total = weeklyLogs.reduce((sum, log) => sum + Number(log.value), 0)
    const weekly_log_count = weeklyLogs.length

    const recent_logs = allLogs
      .slice(0, 10)
      .map(log => ({
        ...log,
        goal_title: goals.find(g => g.id === log.goal_id)?.title || 'Obiettivo non trovato',
      }))

    return {
      weekly_total,
      weekly_log_count,
      goals,
      recent_logs,
    }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // Get all goals
  const { data: goals, error: goalsError } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (goalsError) {
    throw goalsError
  }

  const goalsArray = (goals || []) as Goal[]

  // Get current week range
  const today = new Date()
  const weekStart = getWeekStart(today)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)
  const weekStartStr = formatDate(weekStart)
  const weekEndStr = formatDate(weekEnd)

  // Get logs for current week
  const { data: weeklyLogs, error: weeklyLogsError } = await supabase
    .from('logs')
    .select('value')
    .eq('user_id', user.id)
    .gte('log_date', weekStartStr)
    .lte('log_date', weekEndStr)

  if (weeklyLogsError) {
    throw weeklyLogsError
  }

  const weeklyLogsArray = (weeklyLogs || []) as Pick<Log, 'value'>[]
  const weekly_total = weeklyLogsArray.reduce((sum, log) => sum + Number(log.value), 0)
  const weekly_log_count = weeklyLogsArray.length

  // Get recent logs (last 10) with goal titles
  const { data: recentLogsData, error: recentLogsError } = await supabase
    .from('logs')
    .select('*')
    .eq('user_id', user.id)
    .order('log_date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(10)

  if (recentLogsError) {
    throw recentLogsError
  }

  const recentLogsArray = (recentLogsData || []) as Log[]
  
  // Map logs with goal titles
  const goalMap = new Map(goalsArray.map(goal => [goal.id, goal.title]))
  const recent_logs = recentLogsArray.map(log => ({
    ...log,
    goal_title: goalMap.get(log.goal_id) || 'Obiettivo non trovato',
  })) as Array<Log & { goal_title: string }>

  return {
    weekly_total,
    weekly_log_count,
    goals: goalsArray,
    recent_logs,
  }
}

