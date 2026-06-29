'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { PLANS } from '@/lib/stripe'

export default function SettingsPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleUpgrade = async (plan: 'pro' | 'business') => {
    setLoading(plan)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
    } catch {
      alert('エラーが発生しました')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">設定</h1>

      {/* Upgrade */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-6">プランのアップグレード</h2>
        <div className="grid grid-cols-2 gap-4">
          {(['pro', 'business'] as const).map(planKey => {
            const plan = PLANS[planKey]
            return (
              <div
                key={planKey}
                className={`rounded-xl border p-5 ${
                  planKey === 'pro' ? 'border-indigo-300 bg-indigo-50' : 'border-gray-200'
                }`}
              >
                {planKey === 'pro' && (
                  <div className="text-xs font-semibold text-indigo-600 mb-2">おすすめ</div>
                )}
                <div className="font-bold text-gray-900 text-lg">{plan.name}</div>
                <div className="text-2xl font-bold text-gray-900 mt-1">
                  ¥{plan.price.toLocaleString()}
                  <span className="text-sm font-normal text-gray-500">/月</span>
                </div>
                <ul className="mt-4 space-y-1 mb-5">
                  {plan.features.map((f, i) => (
                    <li key={i} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-indigo-500">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleUpgrade(planKey)}
                  loading={loading === planKey}
                  className="w-full"
                  variant={planKey === 'pro' ? 'default' : 'outline'}
                >
                  {plan.name}にアップグレード
                </Button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
