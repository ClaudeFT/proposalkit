import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatCurrency, PROPOSAL_TYPE_LABELS } from '@/lib/utils'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: profile }, { data: proposals }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user!.id).single(),
    supabase.from('proposals').select('*').eq('user_id', user!.id)
      .order('created_at', { ascending: false }).limit(10),
  ])

  const statusLabel: Record<string, string> = {
    draft: '下書き',
    generated: '生成済み',
    sent: '送付済み',
    accepted: '受注',
    rejected: '失注',
  }

  const statusColor: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-600',
    generated: 'bg-blue-100 text-blue-700',
    sent: 'bg-yellow-100 text-yellow-700',
    accepted: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-600',
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            おかえりなさい、{profile?.full_name || 'ユーザー'}さん 👋
          </h1>
          <p className="text-gray-500 mt-1">提案書を作って受注率を上げましょう</p>
        </div>
        <Link
          href="/proposals/new"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
        >
          ✨ 新しい提案書を作る
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-gray-900">{proposals?.length || 0}</div>
          <div className="text-sm text-gray-500 mt-1">総提案書数</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-green-600">
            {proposals?.filter(p => p.status === 'accepted').length || 0}
          </div>
          <div className="text-sm text-gray-500 mt-1">受注数</div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="text-2xl font-bold text-indigo-600">
            {profile?.plan === 'free'
              ? `${profile?.proposals_used_this_month || 0}/5`
              : '∞'}
          </div>
          <div className="text-sm text-gray-500 mt-1">今月の生成数</div>
        </div>
      </div>

      {/* Proposals list */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="font-semibold text-gray-900">最近の提案書</h2>
        </div>

        {!proposals || proposals.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="text-4xl mb-4">📄</div>
            <p className="text-gray-500 mb-4">まだ提案書がありません</p>
            <Link
              href="/proposals/new"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              最初の提案書を作る →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {proposals.map((proposal) => (
              <Link
                key={proposal.id}
                href={`/proposals/${proposal.id}`}
                className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">{proposal.title}</div>
                  <div className="text-sm text-gray-500 mt-0.5">
                    {PROPOSAL_TYPE_LABELS[proposal.proposal_type]} ·{' '}
                    {new Date(proposal.created_at).toLocaleDateString('ja-JP')}
                  </div>
                </div>
                {proposal.total_amount && (
                  <div className="text-sm font-semibold text-gray-900 flex-shrink-0">
                    {formatCurrency(proposal.total_amount, proposal.currency)}
                  </div>
                )}
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${statusColor[proposal.status]}`}>
                  {statusLabel[proposal.status]}
                </span>
                <span className="text-gray-400">›</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
