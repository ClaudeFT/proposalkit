import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateProposal } from '@/lib/anthropic'
import { canGenerate } from '@/lib/utils'
import { ProposalInput } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (!profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
    }

    if (!canGenerate(profile.plan, profile.proposals_used_this_month)) {
      return NextResponse.json(
        { error: 'Monthly limit reached. Please upgrade to Pro.', code: 'LIMIT_REACHED' },
        { status: 429 }
      )
    }

    const input: ProposalInput = await request.json()

    const generated = await generateProposal(input)

    const { data: proposal, error } = await supabase
      .from('proposals')
      .insert({
        user_id: user.id,
        title: `${input.client_name}様 - ${input.project_overview.slice(0, 50)}`,
        client_name: input.client_name,
        client_company: input.client_company,
        proposal_type: input.proposal_type,
        status: 'generated',
        input_data: input,
        generated_content: generated,
        total_amount: generated.total_amount,
        currency: input.language === 'ja' ? 'JPY' : 'USD',
        language: input.language,
      })
      .select()
      .single()

    if (error) throw error

    await supabase
      .from('profiles')
      .update({ proposals_used_this_month: profile.proposals_used_this_month + 1 })
      .eq('id', user.id)

    return NextResponse.json({ proposal })
  } catch (error) {
    console.error('Generate error:', error)
    return NextResponse.json(
      { error: 'Failed to generate proposal' },
      { status: 500 }
    )
  }
}
