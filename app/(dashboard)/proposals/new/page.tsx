import ProposalForm from '@/components/ProposalForm'

export default function NewProposalPage() {
  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">新しい提案書を作成</h1>
        <p className="text-gray-500 mt-1">情報を入力してAIに提案書を生成させましょう</p>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <ProposalForm />
      </div>
    </div>
  )
}
