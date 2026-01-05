import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/database'
import { isSupabaseConfigured, getMockGoals, MOCK_USER } from '@/lib/mock/data'

type Goal = Database['public']['Tables']['goals']['Row']
type GoalInsert = Database['public']['Tables']['goals']['Insert']
type GoalUpdate = Database['public']['Tables']['goals']['Update']

export async function getGoals() {
  if (!isSupabaseConfigured()) {
    return getMockGoals()
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data as Goal[]
}

export async function getGoalById(id: string) {
  if (!isSupabaseConfigured()) {
    const goal = getMockGoals().find(g => g.id === id)
    if (!goal) throw new Error('Goal not found')
    return goal
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error) {
    throw error
  }

  return data as Goal
}

export async function createGoal(goal: Omit<GoalInsert, 'user_id'>) {
  if (!isSupabaseConfigured()) {
    const { createMockGoal } = await import('@/lib/mock/data')
    return createMockGoal(goal as any)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('goals')
    .insert({ ...goal, user_id: user.id })
    .select()
    .single()

  if (error) {
    throw error
  }

  return data as Goal
}

export async function updateGoal(id: string, updates: GoalUpdate) {
  if (!isSupabaseConfigured()) {
    const { updateMockGoal } = await import('@/lib/mock/data')
    const updated = updateMockGoal(id, updates as any)
    if (!updated) throw new Error('Goal not found')
    return updated
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('goals')
    .update(updates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data as Goal
}

export async function deleteGoal(id: string) {
  if (!isSupabaseConfigured()) {
    const { deleteMockGoal } = await import('@/lib/mock/data')
    if (!deleteMockGoal(id)) throw new Error('Goal not found')
    return
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase
    .from('goals')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw error
  }
}

