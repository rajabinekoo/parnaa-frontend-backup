'use client'

import { useContext, useEffect } from 'react'

import { twMerge } from 'tailwind-merge'
import { TbChecklist } from 'react-icons/tb'
import { useQuery } from '@tanstack/react-query'

import { naChecker } from '@/utils/tools/naChecker'
import { useDictionary } from '@/hooks/use-dictionary'
import { details } from '@/apis/services/analysis.service'
import { AnalysisLoading } from '@/components/atoms/analysis'
import { AnalysisContext } from '@/providers/analysis.provider'
import {
  statusLang,
  statusBgColor,
  statusRowColor,
  statusTextColor,
} from '@/utils/constants/status'

interface IDetailsTableProps {
  data: IDetailsDto
}

const DetailsTable: React.FC<IDetailsTableProps> = ({ data }) => {
  const { locale, dictionary } = useDictionary()

  return (
    <section>
      <div className="flex items-center gap-2 text-md font-medium">
        <p>{data.panel_name}</p>
      </div>
      <div className="max-w-screen overflow-x-auto mt-4 border-1 border-gray-200 rounded-xl">
        <table className="w-full divide-y divide-gray-300">
          <thead className="bg-gray-100">
            <tr>
              {dictionary.analysis.detailsHeaders.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={twMerge(
                    'text-nowrap py-3.5 pr-3 pl-4 text-sm font-semibold text-gray-700 sm:pl-6',
                    locale === 'fa' ? 'text-right' : 'text-left'
                  )}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(Array.isArray(data.biomarkers) ? data.biomarkers : []).map(
              (row, index) => (
                <tr key={index} className={statusRowColor[row.status]}>
                  <td className="py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:pl-6">
                    {row.name}
                  </td>
                  <td className="px-3 py-4 text-sm text-right" dir="ltr">
                    {naChecker(row.patient_result)}
                  </td>
                  <td
                    className="px-3 py-4 text-sm max-w-[300px] text-right"
                    dir="ltr"
                  >
                    <p
                      title={row.reference_range || '-'}
                      className="line-clamp-1"
                    >
                      {naChecker(row.reference_range)}
                    </p>
                  </td>
                  <td className="px-3 py-4 text-sm max-w-[300px] text-right">
                    <div
                      className={twMerge(
                        'flex items-center gap-2 px-3',
                        statusTextColor[row.status]
                      )}
                    >
                      <div
                        className={twMerge(
                          'w-[10px] h-[10px] rounded-full',
                          statusBgColor[row.status]
                        )}
                      ></div>
                      <p>{naChecker(statusLang[locale][row.status])}</p>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-sm max-w-[300px] min-w-[200px]">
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

export const DetailsAnalysisContent: React.FC<IAnalysisContent> = ({
  fileId,
  contentId,
}) => {
  const { setLoading } = useContext(AnalysisContext)
  const { dictionary, locale } = useDictionary()

  const detailsResult = useQuery({
    queryKey: ['details', locale],
    queryFn: () => details({ params: fileId, lang: locale }),
    gcTime: 0,
    staleTime: 0,
  })

  useEffect(() => {
    if (!!contentId) setLoading(contentId, false)
  }, [contentId, detailsResult.isSuccess])

  if (detailsResult.isLoading) {
    return <AnalysisLoading />
  }

  if (detailsResult.isError) {
    throw new Error(
      detailsResult.error.message || JSON.stringify(detailsResult)
    )
  }

  return (
    <main className="space-y-8 py-5">
      <div className="flex items-center gap-x-2 mb-5">
        <TbChecklist className="w-7 h-7 text-primary-700" />
        <p className="text-lg font-semibold text-primary-700">
          {dictionary.analysis.details}
        </p>
      </div>
      {(detailsResult.data || []).map((data, index) => (
        <DetailsTable key={index} data={data} />
      ))}
      <div className={!detailsResult?.data?.length ? 'block' : 'hidden'}>
        <p>{dictionary.analysis.okMessage}</p>
      </div>
    </main>
  )
}
