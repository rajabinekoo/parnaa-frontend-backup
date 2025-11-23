'use client'

import { useContext, useEffect, useMemo } from 'react'

import { twMerge } from 'tailwind-merge'
import { CgSpinnerTwo } from 'react-icons/cg'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'

import { useDictionary } from '@/hooks/use-dictionary'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { AnalyticsList } from '../panel/analytics-list'
import { getFilesList } from '@/apis/services/files.service'
import { Pagination } from '@/components/molecules/pagination'
import { HealthStatusContext } from '@/providers/health-status.provider'

export const DocumentsList: React.FC = () => {
  const searchParams = useSearchParams()
  const { locale, dictionary } = useDictionary()
  const { setLastFile, setFilesCount } = useContext(HealthStatusContext)

  const page = Number(searchParams.get('page') || 1)
  const documents = useQuery({
    queryKey: ['documents-list', page, locale],
    queryFn: () =>
      getFilesList({
        page,
        lang: locale,
        params: undefined,
      }),
  })

  const isEmpty = useMemo(() => {
    if (documents.isPending) return false
    if (!Array.isArray(documents.data?.list)) return false
    const uploadedFilesCount = documents.data.list.filter(Boolean).length
    return uploadedFilesCount === 0
  }, [documents])

  useEffect(() => {
    if (documents.isSuccess && documents.data && !!documents.data?.list?.[0]) {
      setLastFile(documents.data?.list?.[0] as IFile)
      setFilesCount(documents.data.totalItems)
    }
  }, [documents.isSuccess])

  return (
    <section>
      <div className="w-full border-1 border-gray-200 rounded-xl">
        <div
          className={twMerge(
            'flex flex-col justify-center items-center w-full h-[140px] gap-2',
            !isEmpty || documents.isPending ? 'hidden' : ''
          )}
        >
          <EmptySvg />
          <p className="text-xs text-gray-500">
            {dictionary.auxiliary.thereIsNoDocs}
          </p>
        </div>
        <div
          className={twMerge(
            'flex flex-col justify-center items-center w-full h-[140px] gap-3',
            !documents.isPending ? 'hidden' : ''
          )}
        >
          <CgSpinnerTwo className="w-8 h-8 animate-spin" />
          <p className="text-xs text-gray-500">
            {dictionary.auxiliary.downloadingFiles}
          </p>
        </div>
        <div
          className={
            documents.isPending
              ? 'hidden'
              : 'w-full flex flex-col justify-stretch items-stretch'
          }
        >
          <AnalyticsList data={documents.data?.list || []} />
        </div>
      </div>
      {documents.data?.totalPages && (
        <div className="mt-2">
          <Pagination totalPages={documents.data.totalPages} />
        </div>
      )}
    </section>
  )
}
