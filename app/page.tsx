import Link from 'next/link'

const features = [
  {
    icon: '⚡',
    title: '10秒で提案書完成',
    desc: 'クライアント情報とプロジェクト概要を入力するだけ。AIが構成からスケジュール、見積りまで全て自動生成。',
  },
  {
    icon: '💼',
    title: 'プロ品質の文書',
    desc: '10年以上の実績を持つ一流エージェンシーのBDマネージャーが書いたような、受注率の高い提案書が完成。',
  },
  {
    icon: '🌍',
    title: '日本語・英語対応',
    desc: '切り替え一つで英語版も生成。海外クライアントへの提案もすぐに対応可能。',
  },
  {
    icon: '🖨️',
    title: 'PDF出力対応',
    desc: 'そのままブラウザからPDF保存・印刷が可能。メール添付にすぐ使える。',
  },
  {
    icon: '📋',
    title: '提案書履歴',
    desc: '過去の全提案書を保存。再利用・参照がいつでも可能。成功パターンを蓄積しよう。',
  },
  {
    icon: '🔒',
    title: 'セキュア',
    desc: 'あなたのデータは完全に非公開。他のユーザーとは完全に分離されています。',
  },
]

const useCases = [
  { icon: '🖥️', title: 'Web制作フリーランサー', desc: 'ホームページ・LP・ECサイトの提案書' },
  { icon: '⚙️', title: 'システム開発者', desc: 'SOW・システム要件定義書・API開発提案' },
  { icon: '📱', title: 'アプリ開発者', desc: 'iOS/Androidアプリ開発の提案・見積り' },
  { icon: '📊', title: 'Webマーケター', desc: 'SEO・広告運用・マーケ戦略提案書' },
]

const plans = [
  {
    name: 'Free',
    price: '¥0',
    period: '/月',
    desc: '試してみたい方に',
    features: ['提案書生成 月5件まで', '全テンプレート利用', 'PDF出力', '履歴保存（30日間）'],
    cta: '無料で始める',
    href: '/signup',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '¥1,980',
    period: '/月',
    desc: '本格的に使いたい方に',
    features: ['提案書生成 無制限', '全テンプレート利用', 'PDF出力', '履歴保存（無制限）', '日本語・英語対応', 'カスタムブランディング'],
    cta: 'Proを始める',
    href: '/signup?plan=pro',
    highlight: true,
  },
  {
    name: 'Business',
    price: '¥4,980',
    period: '/月',
    desc: 'チームで使いたい方に',
    features: ['Proの全機能', 'チームメンバー5名', 'カスタムテンプレート', 'APIアクセス', 'ホワイトラベル', '優先サポート'],
    cta: 'Businessを始める',
    href: '/signup?plan=business',
    highlight: false,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-bold text-lg text-indigo-700">ProposalKit</span>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">ログイン</Link>
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              無料で始める
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 text-center bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            ✨ Claude AI搭載 — 提案書生成ツール
          </div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            AIが<span className="text-indigo-600">10秒</span>で<br />
            プロ品質の提案書を作る
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Web制作・システム開発フリーランサーのための AI提案書生成ツール。<br />
            クライアント情報を入力するだけで、受注率が上がる提案書・見積書が完成。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              無料で提案書を作る →
            </Link>
            <Link
              href="#pricing"
              className="bg-white text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              料金を見る
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">クレジットカード不要 · 月5件まで無料</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            提案書作成に費やす時間を<br />2時間 → 10秒に
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-sm transition-all">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">こんな方に使われています</h2>
          <p className="text-gray-600 mb-12">フリーランサーから小規模制作会社まで</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {useCases.map((u, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
                <div className="text-4xl mb-3">{u.icon}</div>
                <div className="font-semibold text-gray-900 text-sm mb-1">{u.title}</div>
                <div className="text-xs text-gray-500">{u.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">使い方は3ステップだけ</h2>
          <div className="space-y-8">
            {[
              { step: '01', title: 'クライアント情報を入力', desc: '担当者名・会社名・プロジェクト概要・要件を入力。コピペでもOK。' },
              { step: '02', title: 'AIが提案書を自動生成', desc: 'Claude AIが10〜20秒で、理解→ソリューション→スケジュール→見積りまで完成させます。' },
              { step: '03', title: 'PDF出力して送る', desc: 'そのまま印刷またはPDF保存してクライアントに送付。編集も可能。' },
            ].map((s, i) => (
              <div key={i} className="flex gap-6 text-left items-start bg-gray-50 rounded-2xl p-6">
                <div className="text-4xl font-bold text-indigo-200 flex-shrink-0">{s.step}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-gray-600 text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">シンプルな料金体系</h2>
          <p className="text-center text-gray-600 mb-12">まずは無料で試してください</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 scale-105'
                    : 'bg-white border border-gray-200'
                }`}
              >
                {plan.highlight && (
                  <div className="text-xs font-semibold bg-white/20 rounded-full px-3 py-1 inline-block mb-4">
                    おすすめ
                  </div>
                )}
                <div className={`text-sm font-medium mb-1 ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>
                  {plan.name}
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`text-sm mb-6 ${plan.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>
                  {plan.desc}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className={`text-sm flex gap-2 ${plan.highlight ? 'text-white' : 'text-gray-700'}`}>
                      <span className={plan.highlight ? 'text-indigo-300' : 'text-indigo-500'}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">よくある質問</h2>
          <div className="space-y-6">
            {[
              {
                q: '無料プランでどこまで使えますか？',
                a: '月5件の提案書生成が可能です。全テンプレート・PDF出力・履歴保存（30日間）が利用できます。制限数に達したらProプランへのアップグレードが必要です。',
              },
              {
                q: '生成される提案書の品質はどのくらいですか？',
                a: 'Anthropic社のClaude AIを使用しています。Web制作・システム開発の専門知識を持ったBDマネージャーとして設計されており、理解・ソリューション・スケジュール・見積りを含む本格的な提案書を生成します。ただし、数字や固有仕様はご自身で確認・調整してください。',
              },
              {
                q: 'データは安全ですか？',
                a: 'はい。あなたの提案書データは暗号化されて保存され、他のユーザーからは完全に見えません。第三者に提供することはありません。',
              },
              {
                q: '解約はいつでもできますか？',
                a: 'いつでも解約可能です。解約後は次の請求サイクルから課金されません。解約月の末日まで利用できます。',
              },
            ].map((faq, i) => (
              <div key={i} className="border-b border-gray-100 pb-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">今すぐ無料で試してみる</h2>
          <p className="text-indigo-200 mb-8">クレジットカード不要。30秒で登録完了。</p>
          <Link
            href="/signup"
            className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            無料で提案書を作る →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400 text-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-bold text-white">ProposalKit</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">プライバシーポリシー</Link>
            <Link href="/terms" className="hover:text-white transition-colors">利用規約</Link>
            <a href="mailto:support@proposalkit.app" className="hover:text-white transition-colors">お問い合わせ</a>
          </div>
          <div>© 2025 ProposalKit</div>
        </div>
      </footer>
    </div>
  )
}
