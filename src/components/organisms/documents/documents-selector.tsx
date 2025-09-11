'use client'

import { useContext, useMemo, useState } from 'react'

import moment from 'moment'
import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

import { Button } from '@/components/molecules/button'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { ModalContext } from '@/providers/modal.provider'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'

const items = Array.from(Array(30).keys()).map((_, i) => i)

interface IDocumentsSelectorProps {
  maxSelectedFilesCount?: number
}

export const DocumentsSelector: React.FC<IDocumentsSelectorProps> = ({
  maxSelectedFilesCount = Infinity,
}) => {
  const { setOpen } = useContext(ModalContext)
  const [selected, setSelected] = useState<Record<number, boolean>>({})

  const enableSubmitBtn = useMemo(() => {
    return Object.values(selected).filter((el) => el).length > 0
  }, [selected])

  const onSelectFile = (fileIndex: number) => {
    if (selected[fileIndex]) {
      return setSelected({ ...selected, [fileIndex]: false })
    }
    const selectedFileCount = Object.values(selected).filter((el) => el).length
    if (!!maxSelectedFilesCount && selectedFileCount >= maxSelectedFilesCount)
      return
    setSelected({ ...selected, [fileIndex]: true })
  }

  return (
    <section>
      <div className="max-h-[400px] overflow-auto pl-3">
        <div className="w-full border-1 border-gray-200 rounded-xl overflow-hidden">
          <div
            className={twMerge(
              'flex flex-col justify-center items-center w-full h-[160px] gap-2',
              'hidden'
            )}
          >
            <EmptySvg />
            <p className="text-xs text-gray-500">هیچ فایلی بارگذاری نشده است</p>
            <Link href="/documents">
              <span className="text-primary-600 text-small font-medium cursor-pointers hover:underline">
                افزودن فایل جدید
              </span>
            </Link>
          </div>
          <div>
            {items.map((_, i) => (
              <div onClick={() => onSelectFile(i)} key={i}>
                <FilesManagerRecord
                  fileName="برگه آزمایش"
                  fileFormat="pdf"
                  uploadData={moment().unix() * 1000}
                  selectMode={true}
                  selected={selected[i]}
                  borderLess={i === items.length - 1}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Button
        disabled={!enableSubmitBtn}
        onClick={() => setOpen(false)}
        className="w-full mt-6"
      >
        تایید
      </Button>
    </section>
  )
}
