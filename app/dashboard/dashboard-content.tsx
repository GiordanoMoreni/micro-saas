'use client'

import Link from 'next/link'
import type { DashboardData } from '@/lib/queries/dashboard'
import type { Database } from '@/types/database'

type Goal = Database['public']['Tables']['goals']['Row']
type Log = Database['public']['Tables']['logs']['Row']

interface DashboardContentProps {
  data: DashboardData
}

export function DashboardContent({ data }: DashboardContentProps) {
  const { weekly_total, weekly_log_count, goals, recent_logs } = data

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Overview Settimana */}
      <section>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Questa Settimana</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
          }}
        >
          <div
            style={{
              padding: '1.5rem',
              background: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
            }}
          >
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>
              Totale
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0070f3' }}>
              {weekly_total.toLocaleString('it-IT', { maximumFractionDigits: 2 })}
            </div>
          </div>
          <div
            style={{
              padding: '1.5rem',
              background: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
            }}
          >
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>
              Log
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#333' }}>
              {weekly_log_count}
            </div>
          </div>
        </div>
      </section>

      {/* Obiettivi Attivi */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Obiettivi Attivi</h2>
          <Link
            href="/goals"
            style={{
              fontSize: '0.875rem',
              color: '#0070f3',
              textDecoration: 'none',
              fontWeight: '500',
            }}
          >
            Vedi tutti
          </Link>
        </div>

        {goals.length === 0 ? (
          <div
            style={{
              padding: '3rem 1.5rem',
              textAlign: 'center',
              background: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
            }}
          >
            <div style={{ fontSize: '1.125rem', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
              Nessun obiettivo ancora
            </div>
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1.5rem' }}>
              Crea il tuo primo obiettivo per iniziare a tracciare il tuo progresso
            </div>
            <Link
              href="/goals"
              style={{
                display: 'inline-block',
                padding: '0.75rem 1.5rem',
                background: '#0070f3',
                color: 'white',
                borderRadius: '4px',
                textDecoration: 'none',
                fontWeight: '500',
              }}
            >
              Crea Obiettivo
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {goals.slice(0, 5).map((goal) => {
              const progress = goal.target_value && goal.target_value > 0
                ? Math.min((goal.current_value || 0) / goal.target_value * 100, 100)
                : null

              return (
                <Link
                  key={goal.id}
                  href={`/goals/${goal.id}`}
                  style={{
                    padding: '1rem',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    background: '#fff',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'block',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', marginBottom: '0.25rem', color: '#333' }}>
                        {goal.title}
                      </div>
                      {goal.target_value !== null && (
                        <div style={{ fontSize: '0.875rem', color: '#666' }}>
                          {goal.current_value !== null ? goal.current_value : 0} / {goal.target_value}
                        </div>
                      )}
                    </div>
                    {progress !== null && (
                      <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#0070f3' }}>
                        {progress.toFixed(0)}%
                      </div>
                    )}
                  </div>
                  {progress !== null && (
                    <div
                      style={{
                        width: '100%',
                        height: '6px',
                        background: '#e0e0e0',
                        borderRadius: '3px',
                        overflow: 'hidden',
                        marginTop: '0.5rem',
                      }}
                    >
                      <div
                        style={{
                          width: `${progress}%`,
                          height: '100%',
                          background: progress >= 100 ? '#22c55e' : '#0070f3',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  )}
                </Link>
              )
            })}
            {goals.length > 5 && (
              <Link
                href="/goals"
                style={{
                  padding: '0.75rem',
                  textAlign: 'center',
                  color: '#0070f3',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                }}
              >
                Vedi altri {goals.length - 5} obiettivi
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Ultimi Log */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Ultimi Log</h2>
          {recent_logs.length > 0 && (
            <Link
              href="/goals"
              style={{
                fontSize: '0.875rem',
                color: '#0070f3',
                textDecoration: 'none',
                fontWeight: '500',
              }}
            >
              Vedi tutti
            </Link>
          )}
        </div>

        {recent_logs.length === 0 ? (
          <div
            style={{
              padding: '3rem 1.5rem',
              textAlign: 'center',
              background: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
            }}
          >
            <div style={{ fontSize: '1.125rem', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
              Nessun log ancora
            </div>
            <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '1.5rem' }}>
              {goals.length === 0
                ? 'Crea un obiettivo e aggiungi il tuo primo log'
                : 'Aggiungi log ai tuoi obiettivi per tracciare il progresso'}
            </div>
            {goals.length > 0 && (
              <Link
                href="/goals"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  background: '#0070f3',
                  color: 'white',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  fontWeight: '500',
                }}
              >
                Vai agli Obiettivi
              </Link>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recent_logs.map((log) => (
              <Link
                key={log.id}
                href={`/goals/${log.goal_id}`}
                style={{
                  padding: '1rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  background: '#fff',
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'block',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', marginBottom: '0.25rem', color: '#333' }}>
                      {log.goal_title}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.25rem' }}>
                      {new Date(log.log_date).toLocaleDateString('it-IT', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    {log.notes && (
                      <div style={{ fontSize: '0.875rem', color: '#666', fontStyle: 'italic', marginTop: '0.25rem' }}>
                        {log.notes}
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#0070f3', marginLeft: '1rem' }}>
                    {log.value}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

