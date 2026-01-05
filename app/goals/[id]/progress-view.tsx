'use client'

import type { WeeklyAggregation, GoalProgress } from '@/lib/queries/analytics'

interface ProgressViewProps {
  goalId: string
  progress: GoalProgress
}

export function ProgressView({ progress }: ProgressViewProps) {
  const { total_value, target_value, percentage, weekly_aggregations } = progress

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Progresso</h2>

      {/* Overall Progress */}
      <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#f9f9f9', borderRadius: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#0070f3' }}>
              {total_value.toLocaleString('it-IT', { maximumFractionDigits: 2 })}
            </div>
            {target_value !== null && (
              <div style={{ fontSize: '1rem', color: '#666', marginTop: '0.25rem' }}>
                di {target_value.toLocaleString('it-IT', { maximumFractionDigits: 2 })}
              </div>
            )}
          </div>
          {target_value !== null && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2rem', fontWeight: '700', color: percentage >= 100 ? '#22c55e' : '#0070f3' }}>
                {percentage.toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.25rem' }}>
                Completamento
              </div>
            </div>
          )}
        </div>

        {target_value !== null && (
          <div
            style={{
              width: '100%',
              height: '16px',
              background: '#e0e0e0',
              borderRadius: '8px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: `${Math.min(percentage, 100)}%`,
                height: '100%',
                background: percentage >= 100 ? '#22c55e' : '#0070f3',
                transition: 'width 0.3s ease, background 0.3s ease',
                borderRadius: '8px',
              }}
            />
          </div>
        )}
      </div>

      {/* Weekly Aggregations */}
      {weekly_aggregations.length > 0 && (
        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Andamento Settimanale</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {weekly_aggregations.map((week, index) => {
              const weekPercentage = target_value && target_value > 0
                ? (week.total_value / target_value) * 100
                : 0
              const weeklyTarget = target_value ? target_value / 52 : null // Approximate weekly target
              const weeklyPercentage = weeklyTarget && weeklyTarget > 0
                ? (week.total_value / weeklyTarget) * 100
                : 0

              return (
                <div
                  key={week.week_start}
                  style={{
                    padding: '1.25rem',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    background: '#fff',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                        Settimana {weekly_aggregations.length - index}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>
                        {new Date(week.week_start).toLocaleDateString('it-IT', {
                          day: 'numeric',
                          month: 'short',
                        })} - {new Date(week.week_end).toLocaleDateString('it-IT', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#333' }}>
                        {week.total_value.toLocaleString('it-IT', { maximumFractionDigits: 2 })}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>
                        {week.log_count} {week.log_count === 1 ? 'log' : 'log'}
                      </div>
                    </div>
                  </div>

                  {target_value !== null && (
                    <div>
                      <div
                        style={{
                          width: '100%',
                          height: '8px',
                          background: '#e0e0e0',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          marginTop: '0.5rem',
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.min(weeklyPercentage, 100)}%`,
                            height: '100%',
                            background: weeklyPercentage >= 100 ? '#22c55e' : '#0070f3',
                            transition: 'width 0.3s ease',
                          }}
                        />
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.25rem' }}>
                        {weeklyPercentage.toFixed(1)}% del target settimanale
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {weekly_aggregations.length === 0 && (
        <div style={{ padding: '2rem', textAlign: 'center', background: '#f9f9f9', borderRadius: '8px', color: '#666' }}>
          Nessun dato disponibile. Aggiungi log per vedere il progresso!
        </div>
      )}
    </div>
  )
}

