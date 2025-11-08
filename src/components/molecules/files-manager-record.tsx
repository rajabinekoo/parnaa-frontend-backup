'use client'

import { useMemo } from 'react'

import Link from 'next/link'
import { LuBot } from 'react-icons/lu'
import { twMerge } from 'tailwind-merge'
import { CgSpinner } from 'react-icons/cg'
import {
  HiXMark,
  HiOutlineTrash,
  HiOutlinePresentationChartLine,
} from 'react-icons/hi2'

import { Button } from './button'
import { useDictionary } from '@/hooks/use-dictionary'
import { toPersianDigits } from '@/utils/tools/persianTime'

interface IFilesManagerRecordProps {
  fileId: string
  loading?: boolean
  fileName?: string
  fileFormat?: string
  selected?: boolean
  borderLess?: boolean
  presentMode?: boolean
  uploadData?: string
  hasOverflowScroll?: boolean
  onCancel?: () => void
  onRemove?: (fileId: string) => void
}

export const FilesManagerRecord: React.FC<IFilesManagerRecordProps> = ({
  fileId,
  fileName,
  fileFormat,
  uploadData,
  loading = false,
  selected = false,
  borderLess = false,
  presentMode = false,
  onCancel = undefined,
  hasOverflowScroll = false,
  onRemove = () => undefined,
}) => {
  const { dictionary, direction } = useDictionary()
  const normalizedDate = uploadData
    ? toPersianDigits(uploadData)
    : `${dictionary.auxiliary.date}: ${dictionary.auxiliary.unknown}`
  return (
    <div
      dir={direction}
      className={twMerge(
        'w-full flex flex-nowrap p-2 sm:p-4 justify-between gap-x-10 text-nowrap whitespace-nowrap',
        !borderLess ? 'border-b-1 border-gray-200' : '',
        selected ? 'bg-primary-100' : '',
        hasOverflowScroll ? 'overflow-x-auto' : ''
      )}
    >
      <div
        className={twMerge(
          'flex gap-2 sm:gap-3 flex-nowrap',
          loading ? 'hidden' : ''
        )}
      >
        <div
          className={twMerge(
            'rounded-xl border-1 border-secondary-500 bg-secondary-500 text-white text-xs font-medium',
            'w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] flex items-center justify-center'
          )}
        >
          <span className="mt-1 uppercase">{fileFormat || '?'}</span>
        </div>
        <div className="flex flex-col items-start justify-between">
          <p className="text-small font-semibold truncate max-w-[200px]">
            {fileName}
          </p>
          <p className="text-xs text-gray-500 font-semibold">
            {normalizedDate}
          </p>
        </div>
      </div>
      <div
        className={twMerge(
          'flex gap-2 sm:gap-3 flex-nowrap',
          loading ? '' : 'hidden'
        )}
      >
        <div
          className={twMerge(
            'rounded-xl border-1 border-gray-500 bg-gray-500 text-white text-xs font-medium',
            'w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] flex items-center justify-center'
          )}
        >
          <CgSpinner className="w-7 h-7 sm:w-8 sm:h-8 animate-spin" />
        </div>
        <div className="flex flex-col items-start justify-between">
          <p className="text-small font-semibold">
            {fileName || 'درحال بارگذاری'}
          </p>
          <p className="text-xs text-gray-500">{normalizedDate}</p>
        </div>
      </div>
      <div
        className={twMerge(
          'flex flex-nowrap items-center gap-2 sm:gap-3',
          loading ? 'hidden' : ''
        )}
      >
        {!presentMode && (
          <>
            <Link href={`/chat/${fileId}`}>
              <Button color="primary" type="button" variant="ghost">
                <div className="flex items-center gap-x-2">
                  <span>گفتگو با ربات</span>
                  <LuBot className="w-6 h-6" />
                </div>
              </Button>
            </Link>
            <Link href={`/analysis/${fileId}`}>
              <Button color="primary" type="button" variant="ghost">
                <div className="flex items-center gap-x-2">
                  <span>تحلیل آزمایش</span>
                  <HiOutlinePresentationChartLine className="w-6 h-6" />
                </div>
              </Button>
            </Link>
          </>
        )}
        <button
          type="button"
          onClick={() => onRemove(fileId)}
          className={twMerge(
            'bg-danger-50 text-danger-700 px-3 py-2 rounded-xl hover:bg-danger-100 cursor-pointer flex items-center gap-x-2',
            presentMode ? 'hidden sm:flex' : ''
          )}
        >
          <span>{dictionary.auxiliary.remove}</span>
          <HiOutlineTrash className="w-6 h-6" />
        </button>
      </div>
      <div className={loading ? 'flex items-center' : 'hidden'}>
        {!!onCancel && (
          <button
            onClick={onCancel}
            className="bg-gray-200 text-gray-800 p-1.5 rounded-xl hover:bg-gray-300 cursor-pointer"
          >
            <HiXMark className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  )
}
