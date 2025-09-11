'use client'

import moment from 'moment'
import { twMerge } from 'tailwind-merge'

import { Button } from '@/components/molecules/button'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'

interface IDocumentsManagementProps {
  editMode?: boolean
}

export const DocumentsManagement: React.FC<IDocumentsManagementProps> = ({
  editMode = true,
}) => {
  return (
    <section className="w-full border-1 border-gray-200 rounded-xl overflow-hidden">
      <div
        className={twMerge(
          'flex flex-col justify-center items-center w-full h-[140px] gap-2',
          'hidden'
        )}
      >
        <EmptySvg />
        <p className="text-xs text-gray-500">هیچ فایلی بارگذاری نشده است</p>
      </div>
      <div>
        <FilesManagerRecord
          fileName="برگه آزمایش"
          fileFormat="pdf"
          uploadData={moment().unix() * 1000}
          editMode={editMode}
        />
        <FilesManagerRecord loading={true} />
      </div>
      <div
        className={twMerge(
          'w-full gap-3 items-center',
          'rounded-b-xl bg-gray-100 py-5 px-3 flex-wrap flex justify-between'
        )}
      >
        <div className="flex gap-3 flex-wrap items-center">
          <Button
            className="hidden sm:block sm:w-auto"
            color="gray"
            variant="ghost"
          >
            <span className="text-small">انتخاب فایل</span>
          </Button>
          <p className="text-xs">یا فایل‌های خود را اینجا بکشید و رها کنید</p>
        </div>
        <div className="flex gap-3 items-center w-full sm:w-auto text-xs sm:text-small">
          <Button
            className="block w-full sm:hidden"
            color="gray"
            variant="ghost"
          >
            <span>انتخاب فایل</span>
          </Button>
          <Button className="w-full sm:w-auto" color="secondary">
            ثبت فایل ها
          </Button>
        </div>
      </div>
    </section>
  )
}
