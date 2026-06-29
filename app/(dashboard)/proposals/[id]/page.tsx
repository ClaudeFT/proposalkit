import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import ProposalPreview from '@/components/ProposalPreview'
import Link from 'next/link'
import { Proposal } from '@/types'

export default async function ProposalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: proposal } = await supabase
    .from('proposals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!proposal) notFound()

  return (
    <div className="p-8 max-w-4xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/dashboard" className="hover:text-gray-700">ダッシュボード</Link>
        <span>›</span>
        <span className="text-gray-900 truncate max-w-xs">{proposal.title}</span>
      </div>

      <ProposalPreview proposal={proposal as Proposal} />
    </div>
  )
}
