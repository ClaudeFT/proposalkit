import Anthropic from '@anthropic-ai/sdk'
import { ProposalInput, GeneratedProposal } from '@/types'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export async function generateProposal(input: ProposalInput): Promise<GeneratedProposal> {
  const isJapanese = input.language === 'ja'

  const systemPrompt = isJapanese
    ? `あなたは10年以上の経験を持つトップクラスのWeb制作・システム開発会社のビジネスディベロップメントマネージャーです。
クライアントの要件を深く理解し、受注率が高い、説得力のある提案書を作成することが得意です。
技術的な正確さと、クライアントが理解しやすいビジネス的な表現のバランスを大切にしています。
必ず有効なJSONのみを返してください。`
    : `You are a top-tier Business Development Manager at a leading web and software development agency with 10+ years of experience.
You excel at understanding client requirements and creating compelling proposals with high win rates.
You balance technical accuracy with clear business communication.
Return only valid JSON.`

  const typeLabels: Record<string, string> = {
    web_design: isJapanese ? 'Webデザイン' : 'Web Design',
    web_development: isJapanese ? 'Web制作・開発' : 'Web Development',
    system_development: isJapanese ? 'システム開発' : 'System Development',
    ec_site: isJapanese ? 'ECサイト構築' : 'E-commerce Site',
    lp: isJapanese ? 'ランディングページ制作' : 'Landing Page',
    maintenance: isJapanese ? '保守・運用' : 'Maintenance & Operations',
    seo: isJapanese ? 'SEO・デジタルマーケティング' : 'SEO & Digital Marketing',
    app_development: isJapanese ? 'アプリ開発' : 'App Development',
    custom: isJapanese ? 'カスタムプロジェクト' : 'Custom Project',
  }

  const userPrompt = isJapanese
    ? `以下の情報をもとに、${typeLabels[input.proposal_type]}の提案書を作成してください。

【クライアント情報】
氏名/担当者: ${input.client_name}
会社名: ${input.client_company || '個人'}

【提案者情報】
氏名: ${input.your_name}
会社名: ${input.your_company || '個人'}
メール: ${input.your_email || ''}

【プロジェクト概要】
${input.project_overview}

【要件・希望】
${input.requirements}

【予算感】
${input.budget_range || '未指定'}

【希望納期】
${input.deadline || '未指定'}

【特記事項】
${input.special_notes || 'なし'}

以下のJSON形式で提案書を出力してください:
{
  "executive_summary": "エグゼクティブサマリー（3〜4文）",
  "understanding": "プロジェクトの理解・課題分析（詳細な段落）",
  "solution": "提案するソリューション・アプローチ（詳細な段落）",
  "scope": [
    {
      "category": "作業カテゴリ名",
      "description": "作業内容の説明",
      "deliverables": ["成果物1", "成果物2"]
    }
  ],
  "timeline": [
    {
      "phase": "フェーズ名",
      "duration": "期間（例：2週間）",
      "tasks": ["タスク1", "タスク2"]
    }
  ],
  "pricing": [
    {
      "item": "項目名",
      "description": "詳細説明",
      "quantity": 1,
      "unit_price": 金額（数値・円）,
      "subtotal": 小計（数値・円）
    }
  ],
  "total_amount": 合計金額（数値・円）,
  "payment_terms": "支払い条件の説明",
  "why_us": "選ばれる理由（3〜5つの強み）",
  "next_steps": "次のステップ・アクション",
  "terms": "契約条件・保証・その他重要事項"
}`
    : `Create a ${typeLabels[input.proposal_type]} proposal based on the following information.

CLIENT INFORMATION:
Name/Contact: ${input.client_name}
Company: ${input.client_company || 'Individual'}

PROPOSER INFORMATION:
Name: ${input.your_name}
Company: ${input.your_company || 'Individual'}
Email: ${input.your_email || ''}

PROJECT OVERVIEW:
${input.project_overview}

REQUIREMENTS:
${input.requirements}

BUDGET RANGE:
${input.budget_range || 'Not specified'}

DESIRED DEADLINE:
${input.deadline || 'Not specified'}

SPECIAL NOTES:
${input.special_notes || 'None'}

Output the proposal in this exact JSON format:
{
  "executive_summary": "Executive summary (3-4 sentences)",
  "understanding": "Project understanding and challenge analysis (detailed paragraph)",
  "solution": "Proposed solution and approach (detailed paragraph)",
  "scope": [
    {
      "category": "Work category name",
      "description": "Work description",
      "deliverables": ["Deliverable 1", "Deliverable 2"]
    }
  ],
  "timeline": [
    {
      "phase": "Phase name",
      "duration": "Duration (e.g., 2 weeks)",
      "tasks": ["Task 1", "Task 2"]
    }
  ],
  "pricing": [
    {
      "item": "Item name",
      "description": "Detailed description",
      "quantity": 1,
      "unit_price": amount_in_USD,
      "subtotal": subtotal_in_USD
    }
  ],
  "total_amount": total_in_USD,
  "payment_terms": "Payment terms description",
  "why_us": "Why choose us (3-5 strengths)",
  "next_steps": "Next steps and actions",
  "terms": "Contract terms, warranties, and other important conditions"
}`

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  const jsonMatch = content.text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('No JSON found in response')

  return JSON.parse(jsonMatch[0]) as GeneratedProposal
}
