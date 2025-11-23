'use client'

import { useContext, useMemo } from 'react'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { AnalysisContext } from '@/providers/analysis.provider'
import { analysis, detailsKey, contentsKey } from '@/utils/constants/analysis'

interface IAnalysisControlPanel {
  id: string
}

export const AnalysisControlPanel: React.FC<IAnalysisControlPanel> = ({
  id,
}) => {
  const { push } = useRouter()
  const pathname = usePathname()
  const { dictionary, locale } = useDictionary()
  const searchParams = useSearchParams()
  const { loading } = useContext(AnalysisContext)
  const contents = searchParams.getAll(contentsKey)

  const loadContent = (queryValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const currentContents = params.getAll(contentsKey)
    if (!currentContents.includes(queryValue)) {
      params.append(contentsKey, queryValue)
    }
    push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const activeContents = useMemo(() => {
    return Object.keys(analysis.en).filter((el) => !contents.includes(el))
  }, [contents])

  if (loading) return <></>

  return (
    <section className="w-full sticky bottom-4 flex justify-center">
      <div className="bg-white px-2 py-3 rounded-xl shadow-sm mt-0 w-full space-y-4 border-2 border-gray-200">
        <div className="flex flex-nowrap gap-3 overflow-x-auto text-nowrap">
          <Link href={`/chat/${id}`}>
            <Button color="gray" variant="ghost">
              {dictionary.auxiliary.chat}
            </Button>
          </Link>
          {activeContents.map((el, index) => (
            <Button
              key={index}
              color="gray"
              variant="ghost"
              onClick={() => loadContent(el)}
              disabled={el !== detailsKey}
            >
              {analysis[locale][el]}
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
