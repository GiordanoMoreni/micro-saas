import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getGoalById } from '@/lib/queries/goals'
import { getLogsByGoalId } from '@/lib/queries/logs'
import { getGoalProgress } from '@/lib/queries/analytics'
import { GoalDetail } from './goal-detail'

export default async function GoalDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  try {
    const goal = await getGoalById(params.id)
    const logs = await getLogsByGoalId(params.id)
    const progress = await getGoalProgress(params.id)
    return <GoalDetail goal={goal} initialLogs={logs} progress={progress} />
  } catch (error) {
    redirect('/goals')
  }
}

