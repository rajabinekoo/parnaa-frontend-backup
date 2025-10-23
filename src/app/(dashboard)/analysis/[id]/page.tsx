import { detailsKey } from '@/utils/constants/analysis'
import { AnalysisProvider } from '@/providers/analysis.provider'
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
    <main className="overflow-x-hidden overflow-y-scroll max-h-screen">
      <section className="space-y-8 container mx-auto max-w-[1100px] px-5 pt-24 pb-20">
        <AnalysisProvider initIds={[1, 2]}>
          <AnalysisHeader />
          <MainAnalysisContent contentId={1} />
          {contentsKey[detailsKey] && <DetailsAnalysisContent contentId={2} />}
          <AnalysisControlPanel />
        </AnalysisProvider>
      </section>
    </main>
  )
}

export default AnalysisPage
