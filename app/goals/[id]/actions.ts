'use server'

import { revalidatePath } from 'next/cache'
import { createLog, updateLog, deleteLog } from '@/lib/queries/logs'
import type { Database } from '@/types/database'

type LogInsert = Database['public']['Tables']['logs']['Insert']
type LogUpdate = Database['public']['Tables']['logs']['Update']

export async function createLogAction(goalId: string, data: { value: number; notes?: string | null; log_date: string }) {
  try {
    await createLog({
      goal_id: goalId,
      value: data.value,
      notes: data.notes || null,
      log_date: data.log_date,
    })
    revalidatePath(`/goals/${goalId}`)
    revalidatePath('/goals')
    return { success: true, error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore sconosciuto'
    return { success: false, error: message }
  }
}

export async function updateLogAction(id: string, data: { value?: number; notes?: string | null; log_date?: string }) {
  try {
    const updates: LogUpdate = {}
    if (data.value !== undefined) updates.value = data.value
    if (data.notes !== undefined) updates.notes = data.notes || null
    if (data.log_date !== undefined) updates.log_date = data.log_date

    await updateLog(id, updates)
    revalidatePath('/goals')
    // Revalidate all goal pages since we don't know which goal this log belongs to
    // This is acceptable for a simple implementation
    return { success: true, error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore sconosciuto'
    return { success: false, error: message }
  }
}

export async function deleteLogAction(id: string, goalId: string) {
  try {
    await deleteLog(id)
    revalidatePath(`/goals/${goalId}`)
    revalidatePath('/goals')
    return { success: true, error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore sconosciuto'
    return { success: false, error: message }
  }
}

