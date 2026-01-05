import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getGoals } from '@/lib/queries/goals'
import { GoalsList } from './goals-list'

export default async function GoalsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const goals = await getGoals()

  return (
    <main style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Obiettivi</h1>
      <GoalsList initialGoals={goals} />
    </main>
  )
}

