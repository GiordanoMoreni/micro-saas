'use server'

import { revalidatePath } from 'next/cache'
import { createGoal, updateGoal, deleteGoal } from '@/lib/queries/goals'
import type { Database } from '@/types/database'

type GoalInsert = Database['public']['Tables']['goals']['Insert']
type GoalUpdate = Database['public']['Tables']['goals']['Update']

export async function createGoalAction(data: Omit<GoalInsert, 'user_id' | 'id' | 'created_at' | 'updated_at'>) {
  try {
    await createGoal(data)
    revalidatePath('/goals')
    return { success: true, error: null }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Errore sconosciuto' }
  }
}

export async function updateGoalAction(id: string, data: GoalUpdate) {
  try {
    await updateGoal(id, data)
    revalidatePath('/goals')
    return { success: true, error: null }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Errore sconosciuto' }
  }
}

export async function deleteGoalAction(id: string) {
  try {
    await deleteGoal(id)
    revalidatePath('/goals')
    return { success: true, error: null }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Errore sconosciuto' }
  }
}

