'use client'

export function RealModeIndicator() {
  return (
    <div
      style={{
        padding: '0.5rem 1.5rem',
        background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
        borderBottom: '2px solid #10b981',
        color: '#065f46',
        fontSize: '0.8125rem',
        textAlign: 'center',
        fontWeight: '500',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <span style={{ 
          display: 'inline-block',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#10b981',
        }} />
        <strong>✓ MODALITÀ REALE</strong>
        <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>
          Connesso al database Supabase
        </span>
      </div>
    </div>
  )
}

