'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const plan = searchParams.get('plan') || 'free'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (password.length < 8) {
      setError('パスワードは8文字以上で入力してください')
      setLoading(false)
      return
    }

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })

    if (error) {
      setError(error.message === 'User already registered'
        ? 'このメールアドレスはすでに登録されています'
        : 'エラーが発生しました。もう一度お試しください。')
      setLoading(false)
      return
    }

    if (plan !== 'free') {
      router.push(`/dashboard?upgrade=${plan}`)
    } else {
      router.push('/dashboard?new=true')
    }
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-indigo-700">ProposalKit</Link>
          <p className="text-gray-600 mt-2">
            {plan !== 'free' ? `${plan.charAt(0).toUpperCase() + plan.slice(1)}プランで始める` : '無料アカウントを作成'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            <Input
              label="お名前"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="山田 太郎"
              required
              autoComplete="name"
            />
            <Input
              label="メールアドレス"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
            <Input
              label="パスワード（8文字以上）"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="new-password"
            />

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">{error}</p>
            )}

            <Button type="submit" loading={loading} className="w-full">
              {plan !== 'free' ? `${plan}プランで登録する` : '無料で登録する'}
            </Button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            登録することで
            <Link href="/terms" className="text-indigo-600 hover:underline">利用規約</Link>
            ・
            <Link href="/privacy" className="text-indigo-600 hover:underline">プライバシーポリシー</Link>
            に同意したものとみなします
          </p>

          <p className="text-center text-sm text-gray-600 mt-4">
            すでにアカウントをお持ちの方は{' '}
            <Link href="/login" className="text-indigo-600 hover:underline font-medium">
              ログイン
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
