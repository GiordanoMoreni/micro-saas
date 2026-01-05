// Mock data quando Supabase non è configurato
import type { Database } from '@/types/database'

type Goal = Database['public']['Tables']['goals']['Row']
type Log = Database['public']['Tables']['logs']['Row']

export const MOCK_USER = {
  id: 'mock-user-id',
  email: 'demo@example.com',
}

export const MOCK_GOALS: Goal[] = [
  {
    id: 'goal-1',
    user_id: MOCK_USER.id,
    title: 'Correre 100 km questo mese',
    description: 'Obiettivo di running mensile',
    target_value: 100,
    current_value: 45,
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'goal-2',
    user_id: MOCK_USER.id,
    title: 'Leggere 12 libri',
    description: 'Un libro al mese',
    target_value: 12,
    current_value: 3,
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'goal-3',
    user_id: MOCK_USER.id,
    title: 'Scrivere nel blog',
    description: 'Articoli pubblicati',
    target_value: null,
    current_value: 8,
    created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export const MOCK_LOGS: Log[] = [
  // Log per goal-1 (running)
  {
    id: 'log-1',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 5,
    notes: 'Corsa mattutina al parco',
    log_date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-2',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 8,
    notes: 'Lungo percorso domenicale',
    log_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-3',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 6,
    notes: null,
    log_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-4',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 10,
    notes: 'Sessione intensiva',
    log_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-5',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 7,
    notes: null,
    log_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-6',
    goal_id: 'goal-1',
    user_id: MOCK_USER.id,
    value: 9,
    notes: 'Corsa con amici',
    log_date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
  },
  // Log per goal-2 (libri)
  {
    id: 'log-7',
    goal_id: 'goal-2',
    user_id: MOCK_USER.id,
    value: 1,
    notes: 'Finito "Clean Code"',
    log_date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-8',
    goal_id: 'goal-2',
    user_id: MOCK_USER.id,
    value: 1,
    notes: 'Finito "The Pragmatic Programmer"',
    log_date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'log-9',
    goal_id: 'goal-2',
    user_id: MOCK_USER.id,
    value: 1,
    notes: 'Finito "Designing Data-Intensive Applications"',
    log_date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

let mockGoalsStore = [...MOCK_GOALS]
let mockLogsStore = [...MOCK_LOGS]

export function getMockGoals(): Goal[] {
  return [...mockGoalsStore]
}

export function getMockGoalById(id: string): Goal | null {
  return mockGoalsStore.find(g => g.id === id) || null
}

export function getMockLogsByGoalId(goalId: string): Log[] {
  return mockLogsStore.filter(l => l.goal_id === goalId).sort((a, b) => 
    new Date(b.log_date).getTime() - new Date(a.log_date).getTime()
  )
}

export function createMockGoal(goal: Omit<Goal, 'id' | 'user_id' | 'created_at' | 'updated_at'>): Goal {
  const newGoal: Goal = {
    ...goal,
    id: `goal-${Date.now()}`,
    user_id: MOCK_USER.id,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  mockGoalsStore.push(newGoal)
  return newGoal
}

export function updateMockGoal(id: string, updates: Partial<Goal>): Goal | null {
  const index = mockGoalsStore.findIndex(g => g.id === id)
  if (index === -1) return null
  mockGoalsStore[index] = {
    ...mockGoalsStore[index],
    ...updates,
    updated_at: new Date().toISOString(),
  }
  return mockGoalsStore[index]
}

export function deleteMockGoal(id: string): boolean {
  const index = mockGoalsStore.findIndex(g => g.id === id)
  if (index === -1) return false
  mockGoalsStore.splice(index, 1)
  mockLogsStore = mockLogsStore.filter(l => l.goal_id !== id)
  return true
}

export function createMockLog(log: Omit<Log, 'id' | 'user_id' | 'created_at'>): Log {
  const newLog: Log = {
    ...log,
    id: `log-${Date.now()}`,
    user_id: MOCK_USER.id,
    created_at: new Date().toISOString(),
  }
  mockLogsStore.push(newLog)
  return newLog
}

export function updateMockLog(id: string, updates: Partial<Log>): Log | null {
  const index = mockLogsStore.findIndex(l => l.id === id)
  if (index === -1) return null
  mockLogsStore[index] = {
    ...mockLogsStore[index],
    ...updates,
  }
  return mockLogsStore[index]
}

export function deleteMockLog(id: string): boolean {
  const index = mockLogsStore.findIndex(l => l.id === id)
  if (index === -1) return false
  mockLogsStore.splice(index, 1)
  return true
}

export function getMockLogByGoalIdAndDate(goalId: string, date: string): Log | null {
  return mockLogsStore.find(l => l.goal_id === goalId && l.log_date === date) || null
}

export function getAllMockLogs(): Log[] {
  return [...mockLogsStore]
}

export function getMockLogById(id: string): Log | null {
  return mockLogsStore.find(l => l.id === id) || null
}

export function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_url' &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'your_supabase_anon_key'
  )
}

