'use client'

import { useState, useTransition, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createLogAction, updateLogAction, deleteLogAction } from './actions'
import { LogForm } from './log-form'
import { LogsList } from './logs-list'
import { ProgressView } from './progress-view'
import type { Database } from '@/types/database'
import type { GoalProgress } from '@/lib/queries/analytics'

type Goal = Database['public']['Tables']['goals']['Row']
type Log = Database['public']['Tables']['logs']['Row']

interface GoalDetailProps {
  goal: Goal
  initialLogs: Log[]
  progress: GoalProgress
}

export function GoalDetail({ goal, initialLogs, progress }: GoalDetailProps) {
  const [logs, setLogs] = useState(initialLogs)
  const [showForm, setShowForm] = useState(false)
  const [editingLogId, setEditingLogId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    setLogs(initialLogs)
  }, [initialLogs])

  const progressPercentage = goal.target_value && goal.target_value > 0
    ? Math.min((goal.current_value || 0) / goal.target_value * 100, 100)
    : null

  const handleCreateLog = async (data: { value: number; notes?: string | null; log_date: string }) => {
    setError(null)
    startTransition(async () => {
      const result = await createLogAction(goal.id, data)
      if (result.success) {
        setShowForm(false)
        router.refresh()
      } else {
        setError(result.error || 'Errore durante la creazione del log')
      }
    })
  }

  const handleUpdateLog = async (id: string, data: { value?: number; notes?: string | null; log_date?: string }) => {
    setError(null)
    startTransition(async () => {
      const result = await updateLogAction(id, data)
      if (result.success) {
        setEditingLogId(null)
        router.refresh()
      } else {
        setError(result.error || 'Errore durante l\'aggiornamento del log')
      }
    })
  }

  const handleDeleteLog = async (id: string) => {
    if (!confirm('Sei sicuro di voler eliminare questo log?')) {
      return
    }
    
    setError(null)
    startTransition(async () => {
      const result = await deleteLogAction(id, goal.id)
      if (result.success) {
        router.refresh()
      } else {
        setError(result.error || 'Errore durante l\'eliminazione del log')
      }
    })
  }

  const editingLog = editingLogId ? logs.find(l => l.id === editingLogId) : null

  return (
    <main style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link
          href="/goals"
          style={{
            color: '#0070f3',
            textDecoration: 'none',
            fontSize: '0.9rem',
            marginBottom: '1rem',
            display: 'inline-block',
          }}
        >
          ← Torna agli obiettivi
        </Link>
        <h1 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>{goal.title}</h1>
        {goal.description && (
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>{goal.description}</p>
        )}

        {(goal.target_value !== null || goal.current_value !== null) && (
          <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: '#f9f9f9', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
              <span style={{ color: '#333', fontWeight: '500' }}>
                {goal.current_value !== null ? goal.current_value : 0}
                {goal.target_value !== null && ` / ${goal.target_value}`}
              </span>
              {progressPercentage !== null && (
                <span style={{ color: '#0070f3', fontWeight: '600' }}>
                  {progressPercentage.toFixed(0)}%
                </span>
              )}
            </div>
            {progressPercentage !== null && (
              <div
                style={{
                  width: '100%',
                  height: '12px',
                  background: '#e0e0e0',
                  borderRadius: '6px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPercentage}%`,
                    height: '100%',
                    background: '#0070f3',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {error && (
        <div
          style={{
            padding: '1rem',
            background: '#fee',
            color: '#c00',
            borderRadius: '4px',
            marginBottom: '1.5rem',
            border: '1px solid #fcc',
          }}
        >
          {error}
        </div>
      )}

      <ProgressView goalId={goal.id} progress={progress} />

      <div style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Log Giornalieri</h2>
          {!showForm && !editingLogId && (
            <button
              onClick={() => setShowForm(true)}
              disabled={isPending}
              style={{
                padding: '0.75rem 1.5rem',
                background: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: isPending ? 'not-allowed' : 'pointer',
              }}
            >
              Aggiungi Log
            </button>
          )}
        </div>

        {showForm && (
          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px', background: '#fff' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Nuovo Log</h3>
            <LogForm
              onSubmit={handleCreateLog}
              onCancel={() => setShowForm(false)}
              isPending={isPending}
            />
          </div>
        )}

        <LogsList
          logs={logs}
          editingLogId={editingLogId}
          onEdit={setEditingLogId}
          onDelete={handleDeleteLog}
          onUpdate={handleUpdateLog}
          onCancelEdit={() => setEditingLogId(null)}
          isPending={isPending}
        />
      </div>
    </main>
  )
}

