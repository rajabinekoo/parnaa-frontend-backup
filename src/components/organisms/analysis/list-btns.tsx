'use client'

import { Button } from '@/components/molecules/button'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

const analysis: Record<string, string> = {
  details: 'جزئیات بیشتر',
}

const queryKey = 'contents'
export const AnalysisListBtns: React.FC = () => {
  const { push } = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const contents = searchParams.getAll(queryKey)

  const loadContent = (queryValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const currentContents = params.getAll(queryKey)
    if (!currentContents.includes(queryValue)) {
      params.append(queryKey, queryValue)
    }
    push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex flex-nowrap gap-3 overflow-x-auto text-nowrap">
      {Object.keys(analysis)
        .filter((el) => !contents.includes(el))
        .map((el, index) => (
          <Button
            key={index}
            color="gray"
            variant="ghost"
            onClick={() => loadContent(el)}
          >
            {analysis[el]}
          </Button>
        ))}
    </div>
  )
}
