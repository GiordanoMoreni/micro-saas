'use client'

import type { Database } from '@/types/database'

type Goal = Database['public']['Tables']['goals']['Row']

interface GoalItemProps {
  goal: Goal
  onEdit: () => void
  onDelete: () => void
  isPending: boolean
}

export function GoalItem({ goal, onEdit, onDelete, isPending }: GoalItemProps) {
  const progress = goal.target_value && goal.target_value > 0
    ? Math.min((goal.current_value || 0) / goal.target_value * 100, 100)
    : null

  return (
    <div
      style={{
        padding: '1.5rem',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        background: '#fff',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div style={{ flex: 1 }}>
          <a
            href={`/goals/${goal.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <h3 style={{ margin: 0, marginBottom: '0.5rem', fontSize: '1.25rem', fontWeight: '600', cursor: 'pointer' }}>
              {goal.title}
            </h3>
          </a>
          {goal.description && (
            <p style={{ margin: 0, color: '#666', fontSize: '0.95rem', marginBottom: '1rem' }}>
              {goal.description}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={onEdit}
            disabled={isPending}
            aria-label={`Modifica obiettivo ${goal.title}`}
            style={{
              padding: '0.5rem 1rem',
              background: '#ffffff',
              color: '#374151',
              border: '1px solid #d1d5db',
              fontWeight: '500',
              fontSize: '0.875rem',
            }}
          >
            Modifica
          </button>
          <button
            onClick={onDelete}
            disabled={isPending}
            aria-label={`Elimina obiettivo ${goal.title}`}
            style={{
              padding: '0.5rem 1rem',
              background: '#ffffff',
              color: '#dc2626',
              border: '1px solid #fecaca',
              fontWeight: '500',
              fontSize: '0.875rem',
            }}
          >
            Elimina
          </button>
        </div>
      </div>

      {(goal.target_value !== null || goal.current_value !== null) && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e0e0e0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <span style={{ color: '#666' }}>
              {goal.current_value !== null ? goal.current_value : 0}
              {goal.target_value !== null && ` / ${goal.target_value}`}
            </span>
            {progress !== null && (
              <span style={{ color: '#666', fontWeight: '500' }}>
                {progress.toFixed(0)}%
              </span>
            )}
          </div>
          {progress !== null && (
            <div
              style={{
                width: '100%',
                height: '8px',
                background: '#e0e0e0',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: '#0070f3',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#999' }}>
        Creato il {new Date(goal.created_at).toLocaleDateString('it-IT', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </div>
    </div>
  )
}

