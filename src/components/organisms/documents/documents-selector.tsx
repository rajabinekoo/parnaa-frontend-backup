'use client'

import { useContext, useMemo, useState } from 'react'

import moment from 'moment'
import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'

import { Button } from '@/components/molecules/button'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { ModalContext } from '@/providers/modal.provider'
import { getFilesList } from '@/apis/services/files.service'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'

interface IDocumentsSelectorProps {
  maxSelectedFilesCount?: number
}

export const DocumentsSelector: React.FC<IDocumentsSelectorProps> = ({
  maxSelectedFilesCount = Infinity,
}) => {
  const { push } = useRouter()
  const { setOpen } = useContext(ModalContext)
  const [selected, setSelected] = useState<Record<number, boolean>>({})

  const documents = useQuery({
    queryKey: ['documents-list'],
    queryFn: getFilesList,
  })

  const enableSubmitBtn = useMemo(() => {
    return Object.values(selected).filter((el) => el).length > 0
  }, [selected])

  const isEmpty = useMemo(() => {
    if (documents.isPending) return false
    if (!Array.isArray(documents.data?.list)) return false
    const uploadedFilesCount = documents.data.list.filter(Boolean).length
    return uploadedFilesCount === 0
  }, [documents])

  const onSelectFile = (fileIndex: number) => {
    if (selected[fileIndex]) {
      return setSelected({ ...selected, [fileIndex]: false })
    }
    const selectedFileCount = Object.values(selected).filter((el) => el).length
    if (!!maxSelectedFilesCount && selectedFileCount >= maxSelectedFilesCount)
      return
    setSelected({ ...selected, [fileIndex]: true })
  }

  const onSubmit = () => {
    if (!selected) return undefined
    setOpen(false)
    push(`/analysis`)
  }

  return (
    <section>
      <div className="max-h-[400px] overflow-auto pl-3">
        <div className="w-full border-1 border-gray-200 rounded-xl overflow-hidden">
          <div
            className={twMerge(
              'flex flex-col justify-center items-center w-full h-[160px] gap-2',
              isEmpty ? '' : 'hidden'
            )}
          >
            <EmptySvg />
            <p className="text-xs text-gray-500">هیچ فایلی بارگذاری نشده است</p>
            <Link onClick={() => setOpen(false)} href="/documents">
              <span className="text-primary-600 text-small font-medium cursor-pointers hover:underline">
                افزودن فایل جدید
              </span>
            </Link>
          </div>
          <div className={isEmpty ? 'hidden' : ''}>
            {(documents.data?.list?.filter(Boolean) || []).map((el, i) => (
              <div onClick={() => onSelectFile(i)} key={i}>
                <FilesManagerRecord
                  fileName={el.filename}
                  fileFormat="pdf"
                  uploadData={moment(el.createdAt).unix() * 1000}
                  selectMode={true}
                  selected={selected[i]}
                  borderLess={i === (documents.data?.list?.length || 1) - 1}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Button
        disabled={!enableSubmitBtn}
        onClick={onSubmit}
        className="w-full mt-6"
      >
        تایید
      </Button>
    </section>
  )
}
