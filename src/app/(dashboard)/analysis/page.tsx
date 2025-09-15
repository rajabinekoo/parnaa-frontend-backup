'use client'

import {
  AnalysisHeader,
  MainAnalysisContent,
} from '@/components/molecules/analysis/main'

const AnalysisPage: React.FC = () => {
  return (
    <main className="container mx-auto max-w-[1000px] space-y-8 px-2 pt-10 pb-20">
      <AnalysisHeader />
      <MainAnalysisContent />
    </main>
  )
}

export default AnalysisPage
