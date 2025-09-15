'use client'

import { useMemo } from 'react'
import { twMerge } from 'tailwind-merge'
import { CgSpinner } from 'react-icons/cg'
import { HiOutlinePencilSquare, HiOutlineTrash, HiXMark } from 'react-icons/hi2'

import { timeToPersianlocale } from '@/utils/tools/persianTime'

interface IFilesManagerRecordProps {
  loading?: boolean
  fileName?: string
  fileFormat?: string
  selected?: boolean
  borderLess?: boolean
  selectMode?: boolean
  uploadData?: string | number | Date
  onCancel?: () => void
}

export const FilesManagerRecord: React.FC<IFilesManagerRecordProps> = ({
  fileName,
  fileFormat,
  uploadData,
  loading = false,
  selected = false,
  borderLess = false,
  selectMode = false,
  onCancel = undefined,
}) => {
  const date = useMemo(() => {
    if (loading) return new Intl.DateTimeFormat('fa-IR').format(new Date())
    if (!uploadData) return <span className="text-small">تاریخ نامشخص</span>
    return timeToPersianlocale(new Date(uploadData))
  }, [uploadData, loading])

  return (
    <div
      className={twMerge(
        'w-full flex flex-nowrap p-2 sm:p-4 justify-between',
        !borderLess ? 'border-b-1 border-gray-200' : '',
        !selectMode ? 'bg-gray-50' : 'cursor-pointer hover:bg-gray-50',
        selected ? 'bg-primary-100' : ''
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
          <p className="text-small font-semibold line-clamp-1">{fileName}</p>
          <p className="text-xs text-gray-500">{date}</p>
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
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <div
        className={twMerge(
          'flex flex-nowrap items-center gap-2 sm:gap-3',
          loading || selectMode ? 'hidden' : ''
        )}
      >
        <button className="bg-primary-100 text-primary-500 p-1.5 rounded-xl hover:bg-primary-200/50 cursor-pointer">
          <HiOutlinePencilSquare className="w-6 h-6" />
        </button>
        <button className="bg-danger-50 text-danger-700 p-1.5 rounded-xl hover:bg-danger-100 cursor-pointer">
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
