'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { Prompt } from '../forms/prompt'
import { Button } from '@/components/molecules/button'

const detailsKey = 'details'
const analysis: Record<string, string> = {
  [detailsKey]: 'جزئیات بیشتر',
  diet: 'تغذیه و رژیم غذایی',
  suggestion: 'پیشنهادات مراجعه به پزشک متخصص',
  exercise: 'فعالیت فیزیکی و ورزش',
}

const queryKey = 'contents'
export const AnalysisControlPanel: React.FC = () => {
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

  const activeContents = useMemo(() => {
    return Object.keys(analysis).filter((el) => !contents.includes(el))
  }, [contents])

  return (
    <Prompt disabled={true}>
      <div className="flex flex-nowrap gap-3 overflow-x-auto text-nowrap">
        {activeContents.map((el, index) => (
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
    </Prompt>
  )
}
