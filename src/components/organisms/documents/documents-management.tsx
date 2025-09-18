'use client'

import moment from 'moment'
import { twMerge } from 'tailwind-merge'
import { CgSpinnerTwo } from 'react-icons/cg'
import { useMemo, useRef, useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'

import { Button } from '@/components/molecules/button'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { getFilesList, uploadFilesList } from '@/apis/services/files.service'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'

export const DocumentsManagement: React.FC = () => {
  const [newFiles, setNewFiles] = useState<Record<string, File>>({})
  const inputRef = useRef<React.Ref<HTMLInputElement> | undefined>(undefined)

  const documents = useQuery({
    queryKey: ['documents-list'],
    queryFn: getFilesList,
  })

  const uploadFiles = useMutation({
    mutationKey: ['documents-upload'],
    mutationFn: uploadFilesList,
    onSuccess: () => window.location.reload(),
  })

  const isEmpty = useMemo(() => {
    if (documents.isPending) return false
    if (!Array.isArray(documents.data?.list)) return false
    const uploadingFilesCount = Object.keys(newFiles).length
    const uploadedFilesCount = documents.data.list.filter(Boolean).length
    return uploadedFilesCount === 0 && uploadingFilesCount === 0
  }, [documents, newFiles])

  const onFileSelect = () => {
    if (!inputRef?.current) return
    const input: HTMLInputElement =
      inputRef.current as unknown as HTMLInputElement
    if (!input) return
    input.click()
  }

  const onChangeFileInput: React.ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    const files = event.target.files
    if (files?.length !== 1) return undefined
    const file = files[0]
    const newFilesCopy = { ...newFiles }
    const key = file.name.trim().toLowerCase()
    if (!!newFilesCopy[key]) return undefined
    newFilesCopy[key] = file
    setNewFiles(newFilesCopy)
  }

  const onRemoveSelectedFile = (name: string) => {
    const key = name.trim().toLowerCase()
    const newFilesCopy = { ...newFiles }
    if (!newFilesCopy[key]) return undefined
    delete newFilesCopy[key]
    setNewFiles(newFilesCopy)
  }

  const onSubmit = () => {
    const uploadingFiles = Object.values(newFiles)
    if (!uploadingFiles.length) return undefined
    uploadFiles.mutate(uploadingFiles)
  }

  return (
    <section className="w-full border-1 border-gray-200 rounded-xl overflow-hidden">
      <div
        className={twMerge(
          'flex flex-col justify-center items-center w-full h-[140px] gap-2',
          !isEmpty || documents.isPending || uploadFiles.isPending
            ? 'hidden'
            : ''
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
      <div
        className={twMerge(
          'flex flex-col justify-center items-center w-full h-[140px] gap-3',
          !uploadFiles.isPending ? 'hidden' : ''
        )}
      >
        <CgSpinnerTwo className="w-8 h-8 animate-spin" />
        <p className="text-xs text-gray-500">فایل ها درحال بارگزاری هستند</p>
      </div>
      <div
        className={documents.isPending || uploadFiles.isPending ? 'hidden' : ''}
      >
        {(documents.data?.list?.filter(Boolean) || []).map((el, i) =>
          el.status === 'pending' ? (
            <FilesManagerRecord fileName={el.filename} key={i} loading={true} />
          ) : (
            <FilesManagerRecord
              key={i}
              fileFormat="pdf"
              fileName={el.filename}
              uploadData={moment(el.createdAt).unix() * 1000}
            />
          )
        )}
        {Object.keys(newFiles).map((el, i) => (
          <FilesManagerRecord
            key={i}
            fileName={el}
            loading={true}
            onCancel={() => onRemoveSelectedFile(el)}
          />
        ))}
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
            onClick={onFileSelect}
            type="button"
          >
            <span className="text-small">انتخاب فایل</span>
          </Button>
          {/* <p className="text-xs">یا فایل‌های خود را اینجا بکشید و رها کنید</p> */}
        </div>
        <div className="flex gap-3 items-center w-full sm:w-auto text-xs sm:text-small">
          <label className="relative block w-full sm:hidden cursor-pointer">
            <Button
              className="block w-full sm:hidden"
              color="gray"
              variant="ghost"
              disabled={uploadFiles.isPending}
              type="button"
            >
              <span>انتخاب فایل</span>
            </Button>
            <input
              type="file"
              accept="*/*"
              ref={inputRef as any}
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={onChangeFileInput}
            />
          </label>
          <Button
            onClick={onSubmit}
            className="w-full sm:w-auto"
            color="secondary"
            disabled={uploadFiles.isPending}
            type="button"
          >
            ثبت فایل ها
          </Button>
        </div>
      </div>
    </section>
  )
}
