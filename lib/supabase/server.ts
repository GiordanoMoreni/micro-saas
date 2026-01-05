import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@/types/database'
import { isSupabaseConfigured } from '@/lib/mock/data'

export async function createClient() {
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

  const cookieStore = await cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}
