import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types/database'
import { isSupabaseConfigured } from '@/lib/mock/data'

export function createClient() {
  if (!isSupabaseConfigured()) {
    // Return a mock client that throws on operations
    return {
      auth: {
        getUser: async () => ({
          data: {
            user: {
              id: 'mock-user-id',
              email: 'demo@example.com',
            },
          },
          error: null,
        }),
        signOut: async () => ({ error: null }),
        signInWithPassword: async () => ({ error: null, data: { user: null } }),
        signUp: async () => ({ error: null, data: { user: null } }),
      },
      from: () => {
        throw new Error('Supabase non configurato. Usa le funzioni mock invece.')
      },
    } as any
  }

  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
