'use client'

import { useState, useTransition, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createGoalAction, updateGoalAction, deleteGoalAction } from './actions'
import { GoalForm } from './goal-form'
import { GoalItem } from './goal-item'
import type { Database } from '@/types/database'

type Goal = Database['public']['Tables']['goals']['Row']

interface GoalsListProps {
  initialGoals: Goal[]
}

export function GoalsList({ initialGoals }: GoalsListProps) {
  const [goals, setGoals] = useState(initialGoals)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  useEffect(() => {
    setGoals(initialGoals)
  }, [initialGoals])

  const handleCreate = async (data: { title: string; description?: string | null; target_value?: number | null }) => {
    startTransition(async () => {
      const result = await createGoalAction(data)
      if (result.success) {
        setShowForm(false)
        router.refresh()
      }
    })
  }

  const handleUpdate = async (id: string, data: { title?: string; description?: string | null; target_value?: number | null; current_value?: number | null }) => {
    startTransition(async () => {
      const result = await updateGoalAction(id, data)
      if (result.success) {
        setEditingId(null)
        router.refresh()
      }
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Sei sicuro di voler eliminare questo obiettivo?')) {
      return
    }
    
    startTransition(async () => {
      const result = await deleteGoalAction(id)
      if (result.success) {
        router.refresh()
      }
    })
  }

  const editingGoal = editingId ? goals.find(g => g.id === editingId) : null

  return (
    <div style={{ marginTop: '2rem' }}>
      {!showForm && !editingId && (
        <button
          onClick={() => setShowForm(true)}
          disabled={isPending}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#0070f3',
            color: '#ffffff',
            fontWeight: '500',
            marginBottom: '2rem',
          }}
        >
          Nuovo Obiettivo
        </button>
      )}

      {showForm && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px', background: '#fff' }}>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Nuovo Obiettivo</h2>
          <GoalForm
            onSubmit={(data) => handleCreate(data)}
            onCancel={() => setShowForm(false)}
            isPending={isPending}
          />
        </div>
      )}

      {goals.length === 0 && !showForm ? (
        <p style={{ color: '#666', marginTop: '2rem' }}>
          Nessun obiettivo ancora. Crea il tuo primo obiettivo!
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {goals.map((goal) => (
            <div key={goal.id}>
              {editingId === goal.id ? (
                <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
                  <GoalForm
                    goal={goal}
                    onSubmit={(data) => {
                      handleUpdate(goal.id, data)
                      setEditingId(null)
                    }}
                    onCancel={() => setEditingId(null)}
                    isPending={isPending}
                  />
                </div>
              ) : (
                <GoalItem
                  goal={goal}
                  onEdit={() => setEditingId(goal.id)}
                  onDelete={() => handleDelete(goal.id)}
                  isPending={isPending}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

