import { getMockGoals, getMockLogsByGoalId, MOCK_USER } from './data'
import type { GoalProgress, WeeklyAggregation } from '@/lib/queries/analytics'

function getWeekStart(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(d.setDate(diff))
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function getMockGoalProgress(goalId: string): GoalProgress {
  const goals = getMockGoals()
  const goal = goals.find(g => g.id === goalId)
  if (!goal) {
    throw new Error('Goal not found')
  }

  const logs = getMockLogsByGoalId(goalId)

  const total_value = logs.reduce((sum, log) => sum + Number(log.value), 0)

  const weekMap = new Map<string, { total: number; count: number }>()

  for (const log of logs) {
    const logDate = new Date(log.log_date)
    const weekStart = getWeekStart(logDate)
    const weekKey = formatDate(weekStart)
    
    if (!weekMap.has(weekKey)) {
      weekMap.set(weekKey, { total: 0, count: 0 })
    }
    
    const week = weekMap.get(weekKey)!
    week.total += Number(log.value)
    week.count += 1
  }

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



