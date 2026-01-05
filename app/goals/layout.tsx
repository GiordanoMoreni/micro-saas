import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LogoutButton } from '@/app/dashboard/logout-button'

export default async function GoalsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div>
      <header
        style={{
          padding: '1rem 2rem',
          borderBottom: '1px solid #e0e0e0',
          background: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link
            href="/dashboard"
            style={{
              color: '#666',
              textDecoration: 'none',
              fontWeight: '500',
            }}
          >
            Dashboard
          </Link>
          <Link
            href="/goals"
            style={{
              color: '#0070f3',
              textDecoration: 'none',
              fontWeight: '600',
            }}
          >
            Obiettivi
          </Link>
        </nav>
        <LogoutButton />
      </header>
      {children}
    </div>
  )
}

