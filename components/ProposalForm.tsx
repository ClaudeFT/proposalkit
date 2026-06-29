'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input, Textarea, Select } from '@/components/ui/input'
import { ProposalInput } from '@/types'

const PROPOSAL_TYPES = [
  { value: 'web_development', label: 'Web制作・開発' },
  { value: 'web_design', label: 'Webデザイン' },
  { value: 'system_development', label: 'システム開発' },
  { value: 'ec_site', label: 'ECサイト構築' },
  { value: 'lp', label: 'LP制作' },
  { value: 'app_development', label: 'アプリ開発' },
  { value: 'maintenance', label: '保守・運用' },
  { value: 'seo', label: 'SEO・マーケティング' },
  { value: 'custom', label: 'その他' },
]

export default function ProposalForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState<ProposalInput>({
    client_name: '',
    client_company: '',
    project_overview: '',
    requirements: '',
    budget_range: '',
    deadline: '',
    special_notes: '',
    your_name: '',
    your_company: '',
    your_email: '',
    language: 'ja',
    proposal_type: 'web_development',
  })

  const update = (field: keyof ProposalInput, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        if (data.code === 'LIMIT_REACHED') {
          setError('今月の無料枠（5件）を使い切りました。Proプランにアップグレードしてください。')
        } else {
          setError(data.error || 'エラーが発生しました')
        }
        return
      }

      router.push(`/proposals/${data.proposal.id}`)
    } catch {
      setError('ネットワークエラーが発生しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Language toggle */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">出力言語:</span>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {(['ja', 'en'] as const).map(lang => (
            <button
              key={lang}
              type="button"
              onClick={() => update('language', lang)}
              className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                form.language === lang
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {lang === 'ja' ? '🇯🇵 日本語' : '🇺🇸 English'}
            </button>
          ))}
        </div>
      </div>

      {/* Proposal type */}
      <div className="bg-gray-50 rounded-xl p-6 space-y-4">
        <h3 className="font-semibold text-gray-900">提案書の種類</h3>
        <div className="grid grid-cols-3 gap-3">
          {PROPOSAL_TYPES.map(type => (
            <button
              key={type.value}
              type="button"
              onClick={() => update('proposal_type', type.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                form.proposal_type === type.value
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Client info */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">クライアント情報</h3>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="担当者名 *"
            value={form.client_name}
            onChange={e => update('client_name', e.target.value)}
            placeholder="山田 太郎"
            required
          />
          <Input
            label="会社名"
            value={form.client_company}
            onChange={e => update('client_company', e.target.value)}
            placeholder="株式会社〇〇"
          />
        </div>
      </div>

      {/* Project info */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">プロジェクト情報</h3>
        <Textarea
          label="プロジェクト概要 *"
          value={form.project_overview}
          onChange={e => update('project_overview', e.target.value)}
          placeholder="例：飲食店向けの予約管理システムをゼロから構築したい。現在は電話とFAXで予約を管理しており、ミスが多いため自動化したい。"
          rows={3}
          required
        />
        <Textarea
          label="要件・希望事項 *"
          value={form.requirements}
          onChange={e => update('requirements', e.target.value)}
          placeholder="例：・LINE連携での予約通知&#10;・管理画面でのカレンダー表示&#10;・スマホ対応必須&#10;・3ヶ月以内にリリースしたい"
          rows={4}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="予算感"
            value={form.budget_range}
            onChange={e => update('budget_range', e.target.value)}
            placeholder="例：50〜100万円"
          />
          <Input
            label="希望納期"
            value={form.deadline}
            onChange={e => update('deadline', e.target.value)}
            placeholder="例：2024年3月末"
          />
        </div>
        <Textarea
          label="特記事項"
          value={form.special_notes}
          onChange={e => update('special_notes', e.target.value)}
          placeholder="例：既存システムとのAPI連携が必要、デザインは既存ブランドガイドラインに従う"
          rows={2}
        />
      </div>

      {/* Your info */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">あなた（提案者）の情報</h3>
        <div className="grid grid-cols-3 gap-4">
          <Input
            label="氏名 *"
            value={form.your_name}
            onChange={e => update('your_name', e.target.value)}
            placeholder="田中 花子"
            required
          />
          <Input
            label="会社名・屋号"
            value={form.your_company}
            onChange={e => update('your_company', e.target.value)}
            placeholder="フリーランス / 〇〇制作"
          />
          <Input
            label="メールアドレス"
            type="email"
            value={form.your_email}
            onChange={e => update('your_email', e.target.value)}
            placeholder="you@example.com"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          {error}
          {error.includes('Proプラン') && (
            <a href="/settings" className="ml-2 font-semibold underline">
              アップグレードする →
            </a>
          )}
        </div>
      )}

      <Button type="submit" size="lg" loading={loading} className="w-full">
        {loading ? 'AIが提案書を生成中...' : '✨ AIで提案書を生成する'}
      </Button>

      <p className="text-center text-xs text-gray-500">
        生成には通常10〜20秒かかります。Claude AIが最適な提案書を作成します。
      </p>
    </form>
  )
}
