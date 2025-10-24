'use client'

import { useContext, useEffect, useMemo } from 'react'

import moment from 'moment'
import { twMerge } from 'tailwind-merge'
import { CgSpinnerTwo } from 'react-icons/cg'
import { useQuery } from '@tanstack/react-query'

import { EmptySvg } from '@/components/atoms/empty-svg'
import { getFilesList } from '@/apis/services/files.service'
import { HealthStatusContext } from '@/providers/health-status.provider'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'

export const DocumentsList: React.FC = () => {
  const { setLastFile } = useContext(HealthStatusContext)

  const documents = useQuery({
    queryKey: ['documents-list'],
    queryFn: getFilesList,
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
    }
  }, [documents.isSuccess])

  return (
    <section className="w-full border-1 border-gray-200 rounded-xl overflow-hidden">
      <div
        className={twMerge(
          'flex flex-col justify-center items-center w-full h-[140px] gap-2',
          !isEmpty || documents.isPending ? 'hidden' : ''
        )}
      >
        <EmptySvg />
        <p className="text-xs text-gray-500">هیچ فایلی بارگذاری نشده است</p>
      </div>
      <div
        className={twMerge(
          'flex flex-col justify-center items-center w-full h-[140px] gap-3',
          !documents.isPending ? 'hidden' : ''
        )}
      >
        <CgSpinnerTwo className="w-8 h-8 animate-spin" />
        <p className="text-xs text-gray-500">فایل ها درحال بارگیری هستند</p>
      </div>
      <div className={documents.isPending ? 'hidden' : ''}>
        {(documents.data?.list?.filter(Boolean) || []).map((el, i) =>
          el.status === 'pending' ? (
            <FilesManagerRecord
              fileId={el._id}
              fileName={el.filename}
              key={i}
              loading={true}
            />
          ) : (
            <FilesManagerRecord
              key={i}
              fileId={el._id}
              fileFormat="pdf"
              fileName={el.filename}
              uploadData={moment(el.createdAt).unix() * 1000}
              borderLess={i === (documents.data?.list?.length || 1) - 1}
            />
          )
        )}
      </div>
    </section>
  )
}
