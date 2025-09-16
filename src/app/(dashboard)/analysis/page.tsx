import { detailsKey } from '@/utils/constants/analysis'
import { AnalysisControlPanel } from '@/components/organisms/analysis/control'
import { DetailsAnalysisContent } from '@/components/organisms/analysis/details'
import {
  AnalysisHeader,
  MainAnalysisContent,
} from '@/components/organisms/analysis/main'

const AnalysisPage: React.FC<
  IPageProps<unknown, { contents: string | string[] }>
> = async ({ searchParams }) => {
  let contents = (await searchParams).contents
  if (!Array.isArray(contents)) contents = [contents]
  const contentsKey: Record<string, boolean> = {}
  for (const c of contents) contentsKey[c] = true

  return (
    <main className="container mx-auto max-w-[1000px] space-y-8 px-2 pt-10 pb-20">
      <AnalysisHeader />
      <MainAnalysisContent />
      {contentsKey[detailsKey] && <DetailsAnalysisContent />}
      <AnalysisControlPanel />
    </main>
  )
}

export default AnalysisPage
