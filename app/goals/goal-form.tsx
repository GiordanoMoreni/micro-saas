'use client'

import { useState, useEffect } from 'react'
import type { Database } from '@/types/database'

type Goal = Database['public']['Tables']['goals']['Row']

interface GoalFormProps {
  goal?: Goal
  onSubmit: (data: { title: string; description?: string | null; target_value?: number | null; current_value?: number | null }) => void
  onCancel: () => void
  isPending: boolean
}

export function GoalForm({ goal, onSubmit, onCancel, isPending }: GoalFormProps) {
  const [title, setTitle] = useState(goal?.title || '')
  const [description, setDescription] = useState(goal?.description || '')
  const [targetValue, setTargetValue] = useState(goal?.target_value?.toString() || '')
  const [currentValue, setCurrentValue] = useState(goal?.current_value?.toString() || '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (goal) {
      setTitle(goal.title)
      setDescription(goal.description || '')
      setTargetValue(goal.target_value?.toString() || '')
      setCurrentValue(goal.current_value?.toString() || '')
    }
  }, [goal])

  const validate = () => {
    const newErrors: Record<string, string> = {}
    
    if (!title.trim()) {
      newErrors.title = 'Il titolo è obbligatorio'
    }
    
    if (targetValue && isNaN(Number(targetValue))) {
      newErrors.targetValue = 'Il valore target deve essere un numero'
    }
    
    if (currentValue && isNaN(Number(currentValue))) {
      newErrors.currentValue = 'Il valore corrente deve essere un numero'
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
      title: title.trim(),
      description: description.trim() || null,
      target_value: targetValue ? Number(targetValue) : null,
      current_value: currentValue ? Number(currentValue) : null,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '1.5rem' }}>
        <label htmlFor="title">Titolo *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isPending}
          aria-invalid={errors.title ? 'true' : 'false'}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <span id="title-error" role="alert" style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.5rem', display: 'block' }}>
            {errors.title}
          </span>
        )}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Descrizione
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label htmlFor="targetValue">Valore Target</label>
          <input
            id="targetValue"
            type="number"
            step="any"
            value={targetValue}
            onChange={(e) => setTargetValue(e.target.value)}
            disabled={isPending}
            aria-invalid={errors.targetValue ? 'true' : 'false'}
            aria-describedby={errors.targetValue ? 'targetValue-error' : undefined}
          />
          {errors.targetValue && (
            <span id="targetValue-error" role="alert" style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.5rem', display: 'block' }}>
              {errors.targetValue}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="currentValue">Valore Corrente</label>
          <input
            id="currentValue"
            type="number"
            step="any"
            value={currentValue}
            onChange={(e) => setCurrentValue(e.target.value)}
            disabled={isPending}
            aria-invalid={errors.currentValue ? 'true' : 'false'}
            aria-describedby={errors.currentValue ? 'currentValue-error' : undefined}
          />
          {errors.currentValue && (
            <span id="currentValue-error" role="alert" style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.5rem', display: 'block' }}>
              {errors.currentValue}
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#ffffff',
            color: '#374151',
            border: '1px solid #d1d5db',
            fontWeight: '500',
          }}
        >
          Annulla
        </button>
        <button
          type="submit"
          disabled={isPending}
          style={{
            padding: '0.75rem 1.5rem',
            background: isPending ? '#9ca3af' : '#0070f3',
            color: '#ffffff',
            fontWeight: '500',
          }}
        >
          {isPending ? 'Salvataggio...' : goal ? 'Salva' : 'Crea'}
        </button>
      </div>
    </form>
  )
}

