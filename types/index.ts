export type ProposalStatus = 'draft' | 'generated' | 'sent' | 'accepted' | 'rejected'

export type ProposalType =
  | 'web_design'
  | 'web_development'
  | 'system_development'
  | 'ec_site'
  | 'lp'
  | 'maintenance'
  | 'seo'
  | 'app_development'
  | 'custom'

export type PlanType = 'free' | 'pro' | 'business'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  company_name: string | null
  plan: PlanType
  proposals_used_this_month: number
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  created_at: string
  updated_at: string
}

export interface Proposal {
  id: string
  user_id: string
  title: string
  client_name: string
  client_company: string | null
  proposal_type: ProposalType
  status: ProposalStatus
  input_data: ProposalInput
  generated_content: GeneratedProposal | null
  total_amount: number | null
  currency: 'JPY' | 'USD'
  language: 'ja' | 'en'
  created_at: string
  updated_at: string
}

export interface ProposalInput {
  client_name: string
  client_company?: string
  project_overview: string
  requirements: string
  budget_range?: string
  deadline?: string
  special_notes?: string
  your_name: string
  your_company?: string
  your_email?: string
  language: 'ja' | 'en'
  proposal_type: ProposalType
}

export interface GeneratedProposal {
  executive_summary: string
  understanding: string
  solution: string
  scope: WorkItem[]
  timeline: TimelineItem[]
  pricing: PricingItem[]
  total_amount: number
  payment_terms: string
  why_us: string
  next_steps: string
  terms: string
}

export interface WorkItem {
  category: string
  description: string
  deliverables: string[]
}

export interface TimelineItem {
  phase: string
  duration: string
  tasks: string[]
}

export interface PricingItem {
  item: string
  description: string
  quantity: number
  unit_price: number
  subtotal: number
}
