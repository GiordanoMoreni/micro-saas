'use client'

export function MockBanner() {
  return (
    <div
      style={{
        padding: '1rem 1.5rem',
        background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
        borderBottom: '3px solid #f59e0b',
        color: '#78350f',
        fontSize: '0.9375rem',
        textAlign: 'center',
        fontWeight: '500',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span 
          className="demo-pulse"
          style={{ 
            display: 'inline-block',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#f59e0b',
          }} 
        />
        <strong style={{ fontSize: '1rem' }}>⚠️ MODALITÀ DEMO ATTIVA</strong>
        <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>
          Stai usando dati mockati. Configura Supabase nel file <code style={{ 
            background: 'rgba(0, 0, 0, 0.1)', 
            padding: '0.125rem 0.375rem', 
            borderRadius: '3px',
            fontFamily: 'monospace',
            fontSize: '0.8125rem'
          }}>.env.local</code> per usare il database reale.
        </span>
      </div>
    </div>
  )
}



