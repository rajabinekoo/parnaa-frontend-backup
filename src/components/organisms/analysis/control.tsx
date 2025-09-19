'use client'

import { useContext, useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { Prompt } from '../forms/prompt'
import { Button } from '@/components/molecules/button'
import { analysis, contentsKey, detailsKey } from '@/utils/constants/analysis'
import { AnalysisContext } from '@/providers/analysis.provider'

export const AnalysisControlPanel: React.FC = () => {
  const { push } = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const contents = searchParams.getAll(contentsKey)
  const { loading } = useContext(AnalysisContext)

  const loadContent = (queryValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const currentContents = params.getAll(contentsKey)
    if (!currentContents.includes(queryValue)) {
      params.append(contentsKey, queryValue)
    }
    push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const activeContents = useMemo(() => {
    return Object.keys(analysis).filter((el) => !contents.includes(el))
  }, [contents])

  if (loading) return <></>

  return (
    <Prompt disabled={true}>
      <div className="flex flex-nowrap gap-3 overflow-x-auto text-nowrap">
        {activeContents.map((el, index) => (
          <Button
            key={index}
            color="gray"
            variant="ghost"
            onClick={() => loadContent(el)}
            disabled={el !== detailsKey}
          >
            {analysis[el]}
          </Button>
        ))}
      </div>
    </Prompt>
  )
}
