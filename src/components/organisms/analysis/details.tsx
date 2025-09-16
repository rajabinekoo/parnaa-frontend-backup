'use client'

import { useContext, useEffect } from 'react'

import { twMerge } from 'tailwind-merge'
import { useQuery } from '@tanstack/react-query'

import { AnalysisListBtns } from './list-btns'
import { details } from '@/apis/services/analysis.service'
import { AnalysisElectionContext } from '@/providers/analysis-election.provider'

const headers = ['معیارها', 'مقادیر', 'محدوده نرمال', 'وضعیت', 'توضیحات']

interface IDetailsTableProps {
  data: IDetailsDto
}

const statusTextColor: Record<detailsStatus, string> = {
  بالا: 'text-danger-500',
  نرمال: 'text-green-600',
  پایین: 'text-danger-500',
}

const statusBgColor: Record<detailsStatus, string> = {
  بالا: 'bg-danger-500',
  نرمال: 'bg-green-600',
  پایین: 'bg-danger-500',
}

const DetailsTable: React.FC<IDetailsTableProps> = ({ data }) => {
  return (
    <section>
      <div className="flex items-center gap-2 text-lg font-semibold">
        <p>جزئیات آزمایشات</p>
        <p>{data.panel_name}</p>
      </div>
      <div className="max-w-screen overflow-x-auto mt-4 border-1 border-gray-200 rounded-xl">
        <table className="w-full divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              {headers.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className="text-nowrap py-3.5 pr-3 pl-4 text-right text-sm font-semibold text-gray-700 sm:pl-6"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(Array.isArray(data.biomarkers) ? data.biomarkers : []).map(
              (row, index) => (
                <tr key={index}>
                  <td className="py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:pl-6">
                    {row.name}
                  </td>
                  <td className="px-3 py-4 text-sm">{row.patient_result}</td>
                  <td className="px-3 py-4 text-sm max-w-[300px]">
                    <p
                      title={row.reference_range || '-'}
                      className="line-clamp-1"
                    >
                      {row.reference_range || '-'}
                    </p>
                  </td>
                  <td
                    className={twMerge(
                      'flex flex-nowrap items-center gap-2 justify-start',
                      'px-3 py-4 text-sm font-medium',
                      statusTextColor[row.status]
                    )}
                  >
                    <div
                      className={twMerge(
                        'w-[10px] h-[10px] rounded-full',
                        statusBgColor[row.status]
                      )}
                    ></div>
                    <p>{row.status}</p>
                  </td>
                  <td className="px-3 py-4 text-sm max-w-[300px]">
                    {row.explanation}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

interface IDetailsAnalysisContentProps {
  candidateId: number
}

export const DetailsAnalysisContent: React.FC<IDetailsAnalysisContentProps> = ({
  candidateId,
}) => {
  const election = useContext(AnalysisElectionContext)

  const detailsResult = useQuery({
    queryKey: ['details'],
    queryFn: () => details('1'),
  })

  useEffect(() => {
    election.request(candidateId)
  }, [])

  if (detailsResult.isLoading) {
    return <p>درحال دریافت پاسخ، لطفا منتظر بمانید</p>
  }

  if (
    detailsResult.isError ||
    !Array.isArray(detailsResult.data) ||
    !detailsResult.data?.length
  ) {
    return <p>خطایی پیش آمده است لطفا به ادمین سایت اطلاع دهید</p>
  }

  return (
    <main className="space-y-8 py-5">
      {detailsResult.data.map((data, index) => (
        <DetailsTable key={index} data={data} />
      ))}
      <div
        className={twMerge(
          !election.loading && election.winner == candidateId
            ? 'block'
            : 'hidden'
        )}
      >
        <AnalysisListBtns />
      </div>
    </main>
  )
}
