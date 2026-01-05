'use client'

import type { Database } from '@/types/database'
import { LogForm } from './log-form'

type Log = Database['public']['Tables']['logs']['Row']

interface LogsListProps {
  logs: Log[]
  editingLogId: string | null
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, data: { value?: number; notes?: string | null; log_date?: string }) => void
  onCancelEdit: () => void
  isPending: boolean
}

export function LogsList({
  logs,
  editingLogId,
  onEdit,
  onDelete,
  onUpdate,
  onCancelEdit,
  isPending,
}: LogsListProps) {
  if (logs.length === 0) {
    return (
      <p style={{ color: '#666', padding: '2rem', textAlign: 'center', background: '#f9f9f9', borderRadius: '8px' }}>
        Nessun log ancora. Aggiungi il tuo primo log giornaliero!
      </p>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {logs.map((log) => (
        <div key={log.id}>
          {editingLogId === log.id ? (
            <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px', background: '#fff' }}>
              <LogForm
                log={log}
                onSubmit={(data) => onUpdate(log.id, data)}
                onCancel={onCancelEdit}
                isPending={isPending}
              />
            </div>
          ) : (
            <div
              style={{
                padding: '1.5rem',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                background: '#fff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#333' }}>
                    {log.value}
                  </div>
                  <div style={{ color: '#666', fontSize: '0.95rem' }}>
                    {new Date(log.log_date).toLocaleDateString('it-IT', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
                {log.notes && (
                  <p style={{ margin: 0, color: '#666', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                    {log.notes}
                  </p>
                )}
                <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#999' }}>
                  Creato il {new Date(log.created_at).toLocaleDateString('it-IT', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => onEdit(log.id)}
                  disabled={isPending}
                  style={{
                    padding: '0.5rem 1rem',
                    background: '#f0f0f0',
                    color: '#000',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: isPending ? 'not-allowed' : 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  Modifica
                </button>
                <button
                  onClick={() => onDelete(log.id)}
                  disabled={isPending}
                  style={{
                    padding: '0.5rem 1rem',
                    background: '#fee',
                    color: '#c00',
                    border: '1px solid #fcc',
                    borderRadius: '4px',
                    cursor: isPending ? 'not-allowed' : 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  Elimina
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

