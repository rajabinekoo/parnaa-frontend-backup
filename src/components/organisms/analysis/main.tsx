'use client'

import { useContext, useEffect } from 'react'

import { IoIosWarning } from 'react-icons/io'
import { BiSolidNoEntry } from 'react-icons/bi'
import { useQuery } from '@tanstack/react-query'

import { useDictionary } from '@/hooks/use-dictionary'
import { AnalysisLoading } from '@/components/atoms/analysis'
import { AnalysisContext } from '@/providers/analysis.provider'
import { abnormalities } from '@/apis/services/analysis.service'

export const AnalysisHeader: React.FC = () => {
  const { dictionary } = useDictionary()
  return (
    <section className="flex items-center justify-between w-full">
      <p className="text-xl font-semibold">{dictionary.analysis.title}</p>
      {/* <Button color='primary' variant='ghost' className="cursor-pointer flex items-center gap-x-2">
        <span className='text-xs font-semibold'>دانلود نتایج</span>
        <FaDownload className="w-5 h-5 text-primary-700" />
      </Button> */}
    </section>
  )
}

export const MainAnalysisContent: React.FC<IAnalysisContent> = ({
  fileId,
  contentId,
}) => {
  const { setLoading } = useContext(AnalysisContext)
  const { dictionary, locale } = useDictionary()

  const abnormalitiesResult = useQuery({
    queryKey: ['abnormalities', locale],
    queryFn: () => abnormalities({ params: fileId, lang: locale }),
    gcTime: 0,
    staleTime: 0,
  })

  useEffect(() => {
    if (!!contentId) setLoading(contentId, false)
  }, [contentId, abnormalitiesResult.isSuccess])

  if (abnormalitiesResult.isLoading) {
    return <AnalysisLoading />
  }

  if (abnormalitiesResult.isError) {
    throw new Error(
      abnormalitiesResult.error.message || JSON.stringify(abnormalitiesResult)
    )
  }

  return (
    <>
      <div className="flex items-center gap-x-2 mb-5">
        <BiSolidNoEntry className="w-7 h-7 text-danger-600" />
        <p className="text-lg font-semibold text-danger-600">
          {dictionary.analysis.abnormalities}
        </p>
      </div>
      {(abnormalitiesResult.data?.abnormalFindings || []).map((el, index) => (
        <div key={index} className="space-y-2">
          <p className="text-lg text-danger-600 font-medium">{el.name}</p>
          <p className="text-md">{el.details}</p>
        </div>
      ))}
      <div
        className={
          !abnormalitiesResult.data?.abnormalFindings?.length
            ? 'block'
            : 'hidden'
        }
      >
        <p>{dictionary.analysis.okMessage}</p>
      </div>
      <div className="flex items-center gap-x-2 mb-5">
        <IoIosWarning className="w-7 h-7 text-secondary-300" />
        <p className="text-lg font-semibold text-secondary-300">
          {dictionary.analysis.boundaries}
        </p>
      </div>
      {(abnormalitiesResult.data?.borderlineFindings || []).map((el, index) => (
        <div key={index} className="space-y-2">
          <p className="text-lg text-secondary-300 font-medium">{el.name}</p>
          <p className="text-md">{el.details}</p>
        </div>
      ))}
      <div
        className={
          !abnormalitiesResult.data?.borderlineFindings?.length
            ? 'block'
            : 'hidden'
        }
      >
        <p>{dictionary.analysis.okMessage}</p>
      </div>
      <div
        className={
          !abnormalitiesResult.data?.recommendations?.potentialConditions
            ?.length
            ? 'hidden'
            : 'block'
        }
      >
        <p className="text-lg font-semibold mb-3">
          {dictionary.analysis.diagnosis}
        </p>
        <ul className="pr-5 list-disc space-y-2">
          {abnormalitiesResult.data?.recommendations?.potentialConditions.map(
            (el, index) => (
              <li key={index}>{el}</li>
            )
          )}
        </ul>
      </div>
      <div
        className={
          !abnormalitiesResult.data?.recommendations?.suggestedFollowUpTests
            ?.length
            ? 'hidden'
            : 'block'
        }
      >
        <p className="text-lg font-semibold mb-3">
          {dictionary.analysis.suggestion}
        </p>
        <ul className="pr-5 list-disc space-y-2">
          {abnormalitiesResult.data?.recommendations?.suggestedFollowUpTests.map(
            (el, index) => (
              <li key={index}>{el}</li>
            )
          )}
        </ul>
      </div>
    </>
  )
}
