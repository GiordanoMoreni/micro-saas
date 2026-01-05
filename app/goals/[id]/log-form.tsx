'use client'

import { useState, useEffect } from 'react'
import type { Database } from '@/types/database'

type Log = Database['public']['Tables']['logs']['Row']

interface LogFormProps {
  log?: Log
  onSubmit: (data: { value: number; notes?: string | null; log_date: string }) => void
  onCancel: () => void
  isPending: boolean
}

export function LogForm({ log, onSubmit, onCancel, isPending }: LogFormProps) {
  const today = new Date().toISOString().split('T')[0]
  const [value, setValue] = useState(log?.value?.toString() || '')
  const [notes, setNotes] = useState(log?.notes || '')
  const [logDate, setLogDate] = useState(log?.log_date || today)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (log) {
      setValue(log.value.toString())
      setNotes(log.notes || '')
      setLogDate(log.log_date)
    }
  }, [log])

  const validate = () => {
    const newErrors: Record<string, string> = {}
    
    if (!value.trim()) {
      newErrors.value = 'Il valore è obbligatorio'
    } else if (isNaN(Number(value))) {
      newErrors.value = 'Il valore deve essere un numero'
    }
    
    if (!logDate) {
      newErrors.logDate = 'La data è obbligatoria'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) {
      return
    }

    onSubmit({
      value: Number(value),
      notes: notes.trim() || null,
      log_date: logDate,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <label htmlFor="logDate" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Data *
          </label>
          <input
            id="logDate"
            type="date"
            value={logDate}
            onChange={(e) => setLogDate(e.target.value)}
            disabled={isPending}
            max={today}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: errors.logDate ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem',
            }}
          />
          {errors.logDate && (
            <span style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
              {errors.logDate}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="value" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Valore *
          </label>
          <input
            id="value"
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={isPending}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              border: errors.value ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem',
            }}
          />
          {errors.value && (
            <span style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
              {errors.value}
            </span>
          )}
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label htmlFor="notes" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Note
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          disabled={isPending}
          rows={3}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '1rem',
            fontFamily: 'inherit',
            resize: 'vertical',
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#f0f0f0',
            color: '#000',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: isPending ? 'not-allowed' : 'pointer',
          }}
        >
          Annulla
        </button>
        <button
          type="submit"
          disabled={isPending}
          style={{
            padding: '0.75rem 1.5rem',
            background: isPending ? '#ccc' : '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isPending ? 'not-allowed' : 'pointer',
          }}
        >
          {isPending ? 'Salvataggio...' : log ? 'Salva' : 'Aggiungi'}
        </button>
      </div>
    </form>
  )
}

