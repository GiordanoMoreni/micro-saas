'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_url') {
      await supabase.auth.signOut()
    }
    router.push('/')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      aria-label="Esci dall'account"
      style={{
        padding: '0.5rem 1rem',
        background: '#ffffff',
        color: '#374151',
        border: '1px solid #d1d5db',
        fontWeight: '500',
        fontSize: '0.875rem',
      }}
    >
      Esci
    </button>
  )
}

