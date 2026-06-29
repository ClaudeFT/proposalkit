'use client'

import { Proposal } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface Props {
  proposal: Proposal
}

export default function ProposalPreview({ proposal }: Props) {
  const content = proposal.generated_content
  const currency = proposal.currency as 'JPY' | 'USD'

  if (!content) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <div>
      {/* Actions */}
      <div className="flex gap-3 mb-6 print:hidden">
        <Button onClick={handlePrint} variant="outline" size="sm">
          🖨️ PDF出力 / 印刷
        </Button>
        <Button
          onClick={() => navigator.clipboard.writeText(window.location.href)}
          variant="ghost"
          size="sm"
        >
          🔗 URLをコピー
        </Button>
      </div>

      {/* Proposal Document */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:border-0">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 px-8 py-10 text-white">
          <div className="text-sm font-medium opacity-75 mb-1">
            {new Date(proposal.created_at).toLocaleDateString('ja-JP', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </div>
          <h1 className="text-2xl font-bold mb-1">
            {proposal.client_company || proposal.client_name} 御中
          </h1>
          <p className="text-lg opacity-90">
            {proposal.input_data.your_name}
            {proposal.input_data.your_company && ` / ${proposal.input_data.your_company}`}
          </p>
        </div>

        <div className="px-8 py-8 space-y-10">
          {/* Executive Summary */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
              エグゼクティブサマリー
            </h2>
            <p className="text-gray-700 leading-relaxed">{content.executive_summary}</p>
          </section>

          {/* Understanding */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
              プロジェクト理解
            </h2>
            <p className="text-gray-700 leading-relaxed">{content.understanding}</p>
          </section>

          {/* Solution */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
              提案するソリューション
            </h2>
            <p className="text-gray-700 leading-relaxed">{content.solution}</p>
          </section>

          {/* Scope */}
          {content.scope?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
                作業範囲
              </h2>
              <div className="space-y-4">
                {content.scope.map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="font-semibold text-gray-900 mb-1">{item.category}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    {item.deliverables?.length > 0 && (
                      <ul className="space-y-1">
                        {item.deliverables.map((d, j) => (
                          <li key={j} className="text-sm text-gray-700 flex gap-2">
                            <span className="text-indigo-500 mt-0.5">✓</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Timeline */}
          {content.timeline?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
                スケジュール
              </h2>
              <div className="space-y-3">
                {content.timeline.map((phase, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      {i < content.timeline.length - 1 && (
                        <div className="w-0.5 h-full bg-indigo-200 mt-1" />
                      )}
                    </div>
                    <div className="pb-4">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-semibold text-gray-900">{phase.phase}</span>
                        <span className="text-sm text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                          {phase.duration}
                        </span>
                      </div>
                      <ul className="space-y-0.5">
                        {phase.tasks?.map((task, j) => (
                          <li key={j} className="text-sm text-gray-600">• {task}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pricing */}
          {content.pricing?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
                お見積り
              </h2>
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">項目</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 hidden md:table-cell">詳細</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">単価</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">小計</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {content.pricing.map((item, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900 font-medium">{item.item}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 hidden md:table-cell">{item.description}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">
                          {formatCurrency(item.unit_price, currency)}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                          {formatCurrency(item.subtotal, currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-indigo-50">
                    <tr>
                      <td colSpan={3} className="px-4 py-4 text-right font-bold text-gray-900">
                        合計金額（税別）
                      </td>
                      <td className="px-4 py-4 text-right font-bold text-xl text-indigo-700">
                        {formatCurrency(content.total_amount, currency)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="mt-3 text-sm text-gray-600">{content.payment_terms}</p>
            </section>
          )}

          {/* Why Us */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
              選ばれる理由
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{content.why_us}</p>
          </section>

          {/* Next Steps */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b-2 border-indigo-600 pb-2 mb-4">
              次のステップ
            </h2>
            <p className="text-gray-700 leading-relaxed">{content.next_steps}</p>
          </section>

          {/* Terms */}
          <section className="border-t border-gray-100 pt-8">
            <h2 className="text-sm font-semibold text-gray-500 mb-3">契約条件</h2>
            <p className="text-sm text-gray-500 leading-relaxed">{content.terms}</p>
          </section>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 border-t border-gray-100 pt-6 print:block">
            Generated by ProposalKit — AI Proposal Generator for Freelancers
          </div>
        </div>
      </div>
    </div>
  )
}
