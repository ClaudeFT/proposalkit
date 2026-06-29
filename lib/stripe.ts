import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-06-24.dahlia',
})

export const PLANS = {
  pro: {
    name: 'Pro',
    nameJa: 'Pro',
    price: 1980,
    priceUSD: 14,
    currency: 'jpy',
    description: '無制限の提案書生成',
    features: [
      '提案書・見積書 無制限生成',
      '全テンプレート利用可能',
      'PDF出力',
      '提案書履歴（無制限）',
      '日本語・英語対応',
      'カスタムブランディング',
    ],
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
  },
  business: {
    name: 'Business',
    nameJa: 'Business',
    price: 4980,
    priceUSD: 35,
    currency: 'jpy',
    description: 'チーム向け全機能',
    features: [
      'Proの全機能',
      'チームメンバー5名まで',
      'カスタムテンプレート作成',
      'APIアクセス',
      '優先サポート',
      'ホワイトラベル出力',
    ],
    priceId: process.env.STRIPE_BUSINESS_PRICE_ID!,
  },
}
