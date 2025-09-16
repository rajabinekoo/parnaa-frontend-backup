'use client'

import { useContext, useEffect } from 'react'

import { twMerge } from 'tailwind-merge'
import { IoIosWarning } from 'react-icons/io'
import { BiSolidNoEntry } from 'react-icons/bi'
import { useQuery } from '@tanstack/react-query'

import { AnalysisListBtns } from './list-btns'
import { abnormalities } from '@/apis/services/analysis.service'
import { AnalysisElectionContext } from '@/providers/analysis-election.provider'

export const AnalysisHeader: React.FC = () => {
  return (
    <section className="flex items-center justify-between w-full">
      <p className="text-xl font-semibold">گزارش خلاصه آزمایش</p>
      {/* <Button color='primary' variant='ghost' className="cursor-pointer flex items-center gap-x-2">
        <span className='text-xs font-semibold'>دانلود نتایج</span>
        <FaDownload className="w-5 h-5 text-primary-700" />
      </Button> */}
    </section>
  )
}

interface IMainAnalysisContentProps {
  candidateId: number
}

export const MainAnalysisContent: React.FC<IMainAnalysisContentProps> = ({
  candidateId,
}) => {
  const election = useContext(AnalysisElectionContext)

  const abnormalitiesResult = useQuery({
    queryKey: ['abnormalities'],
    queryFn: () => abnormalities('1'),
  })

  useEffect(() => {
    election.request(candidateId)
  }, [])

  if (abnormalitiesResult.isLoading) {
    return <p>درحال دریافت پاسخ، لطفا منتظر بمانید</p>
  }

  if (abnormalitiesResult.isError) {
    return <p>خطایی پیش آمده است لطفا به ادمین سایت اطلاع دهید</p>
  }

  return (
    <>
      <div className="flex items-center gap-x-2 mb-5">
        <BiSolidNoEntry className="w-7 h-7 text-danger-600" />
        <p className="text-lg font-semibold text-danger-600">موارد حیاتی</p>
      </div>
      {(abnormalitiesResult.data?.abnormalFindings || []).map((el, index) => (
        <div key={index} className="space-y-2">
          <p className="text-lg text-danger-600 font-medium">{el.name}</p>
          <p className="text-md">{el.details}</p>
        </div>
      ))}
      <div className="flex items-center gap-x-2 mb-5">
        <IoIosWarning className="w-7 h-7 text-secondary-300" />
        <p className="text-lg font-semibold text-secondary-300">
          موارد احتیاطی
        </p>
      </div>
      {(abnormalitiesResult.data?.borderlineFindings || []).map((el, index) => (
        <div key={index} className="space-y-2">
          <p className="text-lg text-secondary-300 font-medium">{el.name}</p>
          <p className="text-md">{el.details}</p>
        </div>
      ))}
      <div>
        <p className="text-lg font-semibold mb-3">تشخیص احتمالی</p>
        <ul className="pr-5 list-disc space-y-2">
          {abnormalitiesResult.data?.recommendations.potentialConditions.map(
            (el, index) => (
              <li key={index}>{el}</li>
            )
          )}
        </ul>
      </div>
      <div>
        <p className="text-lg font-semibold mb-3">توصیه و پیشنهادات</p>
        <ul className="pr-5 list-disc space-y-2">
          {abnormalitiesResult.data?.recommendations.suggestedFollowUpTests.map(
            (el, index) => (
              <li key={index}>{el}</li>
            )
          )}
        </ul>
      </div>
      <div
        className={twMerge(
          !election.loading && election.winner == candidateId
            ? 'block'
            : 'hidden'
        )}
      >
        <AnalysisListBtns />
      </div>
    </>
  )
}
