import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { PlanType } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: 'JPY' | 'USD' = 'JPY') {
  if (currency === 'JPY') {
    return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(amount)
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function getMonthlyLimit(plan: PlanType): number {
  const limits: Record<PlanType, number> = {
    free: 5,
    pro: Infinity,
    business: Infinity,
  }
  return limits[plan]
}

export function canGenerate(plan: PlanType, usedThisMonth: number): boolean {
  return usedThisMonth < getMonthlyLimit(plan)
}

export const PROPOSAL_TYPE_LABELS: Record<string, string> = {
  web_design: 'Webデザイン',
  web_development: 'Web制作',
  system_development: 'システム開発',
  ec_site: 'ECサイト構築',
  lp: 'LP制作',
  maintenance: '保守・運用',
  seo: 'SEO・マーケティング',
  app_development: 'アプリ開発',
  custom: 'その他',
}
