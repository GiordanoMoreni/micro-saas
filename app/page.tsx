import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function Home() {
  const isConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_url'
  
  if (isConfigured) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      redirect('/dashboard')
    }
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Micro SaaS</h1>
      <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        Benvenuto nella tua applicazione SaaS minimale.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link
          href="/login"
          style={{
            padding: '0.75rem 1.5rem',
            background: '#0070f3',
            color: 'white',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          Accedi
        </Link>
        <Link
          href="/signup"
          style={{
            padding: '0.75rem 1.5rem',
            background: '#f0f0f0',
            color: '#000',
            borderRadius: '4px',
            display: 'inline-block',
          }}
        >
          Registrati
        </Link>
      </div>
    </main>
  )
}

