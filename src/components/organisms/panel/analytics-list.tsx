'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { LuBot } from 'react-icons/lu'
import { twMerge } from 'tailwind-merge'
import { useRouter } from 'next/navigation'
import { HiOutlinePresentationChartLine } from 'react-icons/hi2'

import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { localizedPush } from '@/utils/tools/localizedPush'
import {
  persianDateToPesianLocale,
  persianDateToGregorianLocale,
} from '@/utils/tools/persianTime'

interface IAnalyticsHistoryProps {
  data?: IFile[]
}

export const AnalyticsList: React.FC<IAnalyticsHistoryProps> = ({ data }) => {
  const empty = !Array.isArray(data) || data?.length === 0
  const { dictionary, locale } = useDictionary()
  const router = useRouter()
  const headers = useMemo(
    () => dictionary.panel.documents.headers,
    [dictionary]
  )
  return (
    <section className="max-w-screen overflow-x-auto border-1 border-gray-200 rounded-xl">
      <table className="w-full divide-y divide-gray-300">
        <thead className="bg-gray-100">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={twMerge(
                  'text-nowrap py-3.5 text-sm font-semibold text-gray-700',
                  ['fa'].includes(locale)
                    ? 'text-right pr-3 pl-4 sm:pl-6'
                    : 'text-left pr-4 pl-3 sm:pr-6'
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        {!empty ? (
          <tbody className="divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index}>
                <td className="px-3 py-4 text-sm whitespace-nowrap">
                  <div className={twMerge('flex gap-2 sm:gap-3 flex-nowrap')}>
                    <div
                      className={twMerge(
                        'rounded-xl border-1 border-secondary-400 bg-secondary-400 text-white text-xs font-medium',
                        'w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] flex items-center justify-center'
                      )}
                    >
                      <span className="mt-1 uppercase">PDF</span>
                    </div>
                    <div className="flex flex-col items-start justify-between">
                      <p className="text-small font-semibold truncate max-w-[200px]">
                        {row.filename}
                      </p>
                      <div className="flex gap-x-1 items-center">
                        <p className="text-xs text-gray-500 font-semibold">
                          {dictionary.auxiliary.date}:
                        </p>
                        <p className="text-xs text-gray-500 font-semibold">
                          {row.testDate
                            ? ['fa'].includes(locale)
                              ? persianDateToPesianLocale(row.testDate)
                              : persianDateToGregorianLocale(row.testDate)
                            : dictionary.auxiliary.unknown}
                        </p>
                      </div>
                    </div>
                  </div>
                </td>
                <td
                  className={twMerge(
                    'px-3 py-4 text-sm max-w-[300px]',
                    locale === 'fa' ? 'text-right' : 'text-left'
                  )}
                >
                  <span className="text-xs text-gray-700 font-semibold">
                    {row.fileLabResultOverallStatus}
                  </span>
                </td>
                <td>
                  <div className="gap-x-3 text-sm flex flex-nowrap text-nowrap whitespace-nowrap pl-3">
                    <Link href={`/chat/${row._id}`}>
                      <Button color="primary" type="button" variant="ghost">
                        <div className="flex items-center gap-x-2">
                          <span>{dictionary.auxiliary.chat}</span>
                          <LuBot className="min-w-6 min-h-6 max-w-6 max-h-6" />
                        </div>
                      </Button>
                    </Link>
                    <Button
                      onClick={() =>
                        localizedPush(router, locale, `/analysis/${row._id}`)
                      }
                      color="primary"
                      type="button"
                      variant="ghost"
                    >
                      <div className="flex items-center gap-x-2">
                        <span>{dictionary.auxiliary.analysis}</span>
                        <HiOutlinePresentationChartLine className="min-w-6 min-h-6 max-w-6 max-h-6" />
                      </div>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            <tr>
              <td colSpan={5}>
                <div className="w-full min-h-[200px] flex flex-col gap-2 items-center justify-center">
                  <EmptySvg />
                  <p className="text-small text-gray-400 font-semibold">
                    {dictionary.panel.documents.empty}
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </section>
  )
}
