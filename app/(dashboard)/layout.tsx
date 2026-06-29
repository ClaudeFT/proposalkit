import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, plan, proposals_used_this_month')
    .eq('id', user.id)
    .single()

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col fixed h-full">
        <div className="p-4 border-b border-gray-100">
          <Link href="/dashboard" className="font-bold text-indigo-700 text-lg">
            ProposalKit
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            🏠 ダッシュボード
          </Link>
          <Link
            href="/proposals/new"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            ✨ 新しい提案書
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            📋 提案書一覧
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-3">
          {/* Plan badge */}
          <div className="bg-gray-50 rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-500">プラン</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                profile?.plan === 'free'
                  ? 'bg-gray-200 text-gray-700'
                  : 'bg-indigo-100 text-indigo-700'
              }`}>
                {profile?.plan?.toUpperCase() || 'FREE'}
              </span>
            </div>
            {profile?.plan === 'free' && (
              <div>
                <div className="text-xs text-gray-600 mb-1">
                  今月: {profile.proposals_used_this_month}/5件
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all"
                    style={{ width: `${(profile.proposals_used_this_month / 5) * 100}%` }}
                  />
                </div>
                <Link
                  href="/settings"
                  className="block mt-2 text-center text-xs font-medium text-indigo-600 hover:underline"
                >
                  Proにアップグレード →
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/settings"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            ⚙️ 設定
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-56 flex-1 min-h-screen">
        {children}
      </main>
    </div>
  )
}
