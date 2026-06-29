# ProposalKit — AI Proposal Generator for Freelancers

**AIが10秒でプロ品質の提案書・見積書を作るSaaS**

Web制作・システム開発フリーランサーのための AI提案書生成ツール。クライアント情報とプロジェクト概要を入力するだけで、受注率が上がる提案書が完成します。

[🇺🇸 English](#english) | [🇯🇵 日本語](#japanese)

---

## 🚀 Features

- **10-second proposal generation** — Powered by Claude AI (Anthropic)
- **Professional quality** — Executive summary, scope, timeline, pricing, terms
- **Bilingual** — Japanese & English output
- **PDF export** — Print or save directly from browser
- **Proposal history** — Store and reuse past proposals
- **Freemium** — 5 proposals/month free, unlimited with Pro

## 📋 Proposal Types

- Web Design / Web Development
- System Development
- E-commerce Sites / Landing Pages
- App Development (iOS/Android)
- SEO & Marketing
- Maintenance & Operations

---

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL + Auth)
- **AI**: Anthropic Claude API (claude-sonnet-4-6)
- **Payments**: Stripe
- **Hosting**: Vercel

---

## 🏃 Self-hosting

### Prerequisites

- Node.js 18+
- Supabase account (free tier available)
- Anthropic API key
- Stripe account (free)

### Setup

```bash
git clone https://github.com/YOUR_USERNAME/proposalkit
cd proposalkit
npm install
cp .env.local .env.local.example  # edit with your values
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
ANTHROPIC_API_KEY=your_anthropic_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_PRO_PRICE_ID=your_pro_price_id
STRIPE_BUSINESS_PRICE_ID=your_business_price_id
```

### Database

Run `supabase/migrations/001_initial.sql` in your Supabase SQL editor.

### Run

```bash
npm run dev
# Open http://localhost:3000
```

---

## 💰 Pricing

| Plan | Price | Proposals/month |
|------|-------|-----------------|
| Free | ¥0 | 5 |
| Pro | ¥1,980/month | Unlimited |
| Business | ¥4,980/month | Unlimited + Team features |

---

## 📄 License

MIT License — free to self-host and modify.

---

<a name="english"></a>
## English

ProposalKit generates professional client proposals in 10 seconds using Claude AI. Built for web developers, designers, and system engineers who want to win more clients without spending hours writing proposals.

**Live**: [proposalkit.app](https://proposalkit.app)

<a name="japanese"></a>
## 日本語

ProposalKitはClaude AIを使って10秒でプロ品質の提案書を生成します。Web制作・システム開発フリーランサーが、提案書作成の時間を削減して受注率を上げるために作られました。

**使ってみる**: [proposalkit.app](https://proposalkit.app)
