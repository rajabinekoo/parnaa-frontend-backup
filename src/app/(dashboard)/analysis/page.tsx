import { DetailsAnalysisContent } from '@/components/organisms/analysis/details'
import { AnalysisElectionProvider } from '@/providers/analysis-election.provider'
import {
  AnalysisHeader,
  MainAnalysisContent,
} from '@/components/organisms/analysis/main'

const AnalysisPage: React.FC<
  IPageProps<unknown, { contents: string | string[] }>
> = async ({ searchParams }) => {
  let contents = (await searchParams).contents
  if (!Array.isArray(contents)) contents = [contents]

  let candidates = 1
  if (contents.includes('details')) candidates += 1

  return (
    <main className="container mx-auto max-w-[1000px] space-y-8 px-2 pt-10 pb-20">
      <AnalysisHeader />
      <AnalysisElectionProvider candidates={candidates}>
        <MainAnalysisContent candidateId={1} />
        {candidates >= 2 && <DetailsAnalysisContent candidateId={2} />}
      </AnalysisElectionProvider>
    </main>
  )
}

export default AnalysisPage
