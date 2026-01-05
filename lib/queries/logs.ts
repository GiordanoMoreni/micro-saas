import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/database'
import { isSupabaseConfigured, getMockLogsByGoalId } from '@/lib/mock/data'

type Log = Database['public']['Tables']['logs']['Row']
type LogInsert = Database['public']['Tables']['logs']['Insert']
type LogUpdate = Database['public']['Tables']['logs']['Update']

export async function getLogsByGoalId(goalId: string) {
  if (!isSupabaseConfigured()) {
    return getMockLogsByGoalId(goalId)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('logs')
    .select('*')
    .eq('goal_id', goalId)
    .eq('user_id', user.id)
    .order('log_date', { ascending: false })

  if (error) {
    throw error
  }

  return data as Log[]
}

export async function getLogByGoalIdAndDate(goalId: string, date: string) {
  if (!isSupabaseConfigured()) {
    const { getMockLogByGoalIdAndDate } = await import('@/lib/mock/data')
    return getMockLogByGoalIdAndDate(goalId, date)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('logs')
    .select('*')
    .eq('goal_id', goalId)
    .eq('log_date', date)
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data as Log | null
}

export async function getLogById(id: string) {
  if (!isSupabaseConfigured()) {
    const { getMockLogById } = await import('@/lib/mock/data')
    const log = getMockLogById(id)
    if (!log) throw new Error('Log not found')
    return log
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { data, error } = await supabase
    .from('logs')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error) {
    throw error
  }

  return data as Log
}

export async function createLog(log: Omit<LogInsert, 'user_id'>) {
  if (!isSupabaseConfigured()) {
    const { createMockLog, getMockLogByGoalIdAndDate } = await import('@/lib/mock/data')
    if (log.log_date) {
      const existing = getMockLogByGoalIdAndDate(log.goal_id, log.log_date)
      if (existing) {
        throw new Error('Log già esistente per questa data')
      }
    }
    return createMockLog(log as any)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // Check if log already exists for this date and goal
  if (log.log_date) {
    const existing = await getLogByGoalIdAndDate(log.goal_id, log.log_date)
    if (existing) {
      throw new Error('Log già esistente per questa data')
    }
  }

  const { data, error } = await supabase
    .from('logs')
    .insert({ ...log, user_id: user.id })
    .select()
    .single()

  if (error) {
    // Handle unique constraint violation
    if (error.code === '23505') {
      throw new Error('Esiste già un log per questa data')
    }
    throw error
  }

  return data as Log
}

export async function updateLog(id: string, updates: LogUpdate) {
  if (!isSupabaseConfigured()) {
    const { updateMockLog, getMockLogById, getMockLogByGoalIdAndDate } = await import('@/lib/mock/data')
    const currentLog = getMockLogById(id)
    if (!currentLog) throw new Error('Log not found')
    
    if (updates.log_date) {
      const existing = getMockLogByGoalIdAndDate(currentLog.goal_id, updates.log_date)
      if (existing && existing.id !== id) {
        throw new Error('Esiste già un log per questa data')
      }
    }
    
    const updated = updateMockLog(id, updates as any)
    if (!updated) throw new Error('Log not found')
    return updated
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // If log_date is being updated, check for duplicates
  if (updates.log_date) {
    const currentLog = await getLogById(id)
    const existing = await getLogByGoalIdAndDate(currentLog.goal_id, updates.log_date)
    if (existing && existing.id !== id) {
      throw new Error('Esiste già un log per questa data')
    }
  }

  const { data, error } = await supabase
    .from('logs')
    .update(updates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) {
    if (error.code === '23505') {
      throw new Error('Esiste già un log per questa data')
    }
    throw error
  }

  return data as Log
}

export async function deleteLog(id: string) {
  if (!isSupabaseConfigured()) {
    const { deleteMockLog } = await import('@/lib/mock/data')
    if (!deleteMockLog(id)) throw new Error('Log not found')
    return
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase
    .from('logs')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    throw error
  }
}
