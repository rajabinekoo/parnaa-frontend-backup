'use client'

import { useCallback, useContext, useEffect, useState } from 'react'

import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { CgSpinner } from 'react-icons/cg'
import { useRouter } from 'next/navigation'
import { MdOutlineFileUpload } from 'react-icons/md'
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { Dictionary } from '@/get-dictionary'
import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { ModalContext } from '@/providers/modal.provider'
import { localizedPush } from '@/utils/tools/localizedPush'
import { Modal } from '@/components/molecules/overlays/modal'
import { FilesManagerRecord } from '@/components/molecules/files-manager-record'
import {
  uploadDocument,
  docProcessingStatus,
} from '@/apis/services/files.service'

interface IStatesProps {
  dictionary: Dictionary
}

const Success: React.FC<
  { fileId: string; clear: () => void } & IStatesProps
> = ({ fileId, clear, dictionary }) => {
  const router = useRouter()
  const { locale } = useDictionary()
  return (
    <div className="flex items-center justify-center flex-col gap-y-4 w-full px-2 sm:px-6 md:px-10 py-5">
      <FaCheckCircle className="w-14 h-14 sm:w-16 sm:h-16 fill-success" />
      <p className="text-sm sm:text-md font-semibold text-success">
        {dictionary.overlays.uploadDocument.success.label}
      </p>
      <Link href={`/analysis/${fileId}`} className="block w-full">
        <Button
          onClick={() => {
            localizedPush(router, locale, `/analysis/${fileId}`)
            clear()
          }}
          className="w-full"
          variant="ghost"
        >
          {dictionary.auxiliary.analysis}
        </Button>
      </Link>
    </div>
  )
}

const Error: React.FC<IStatesProps> = ({ dictionary }) => {
  return (
    <div className="flex items-center justify-center flex-col gap-y-4 w-full sm:px-6 md:px-10 py-5">
      <FaTimesCircle className="w-14 h-14 sm:w-16 sm:h-16 fill-danger-600" />
      <p className="text-sm sm:text-md font-semibold text-danger-600">
        {dictionary.overlays.uploadDocument.failed.label}
      </p>
      <p className="text-small text-gray-500">
        {dictionary.overlays.uploadDocument.failed.description}
      </p>
    </div>
  )
}

const UploadingAndProcessing: React.FC<IStatesProps> = ({ dictionary }) => {
  return (
    <div className="flex items-center justify-center flex-col gap-y-4 w-full sm:px-6 md:px-10 py-5">
      <CgSpinner className="w-14 h-14 sm:w-16 sm:h-16 animate-spin" />
      <p className="text-sm sm:text-md font-semibold">
        {dictionary.overlays.uploadDocument.loading.label}
      </p>
    </div>
  )
}

const SelectFile: React.FC<{
  submit: (_: File) => any
}> = ({ submit }) => {
  const [selectedFile, setSelectedFile] = useState<File>()
  const { locale, dictionary } = useDictionary()

  const onChangeFileInput: React.ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    const files = event.target.files
    if (files?.length !== 1) return undefined
    setSelectedFile(files[0])
  }

  const onRemoveFileInput = () => {
    setSelectedFile(undefined)
  }

  return (
    <div
      className={twMerge(
        ['fa'].includes(locale) ? 'text-right' : 'text-left',
        'space-y-5'
      )}
    >
      <p className="text-small text-gray-500">
        {dictionary.overlays.uploadDocument.description}
      </p>
      {selectedFile ? (
        <>
          <FilesManagerRecord
            fileId=""
            borderLess={true}
            presentMode={true}
            hasOverflowScroll={true}
            fileName={selectedFile.name}
            onRemove={() => onRemoveFileInput()}
          />
          <div className="space-y-2">
            <Button
              type="button"
              color="danger"
              variant="ghost"
              className="block w-full sm:hidden"
              onClick={onRemoveFileInput}
            >
              <span>{dictionary.auxiliary.remove}</span>
            </Button>
            <Button
              type="button"
              color="primary"
              className="block w-full"
              onClick={() => submit(selectedFile)}
            >
              <span>{dictionary.auxiliary.submit}</span>
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="border border-gray-200 rounded-xl flex flex-col items-center justify-center py-5 gap-y-3">
            <EmptySvg />
            <p className="text-small text-gray-500">
              {dictionary.overlays.uploadDocument.emptySelectedFiles}
            </p>
          </div>
          <label className="relative block w-full cursor-pointer">
            <Button className="block w-full" color="primary" type="button">
              <span>{dictionary.overlays.uploadDocument.btn}</span>
            </Button>
            <input
              type="file"
              accept=".pdf"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={onChangeFileInput}
            />
          </label>
        </>
      )}
    </div>
  )
}

interface IDocumentUploaderProps {
  selfControl?: boolean
}

export const DocumentUploader: React.FC<IDocumentUploaderProps> = ({
  selfControl = true,
}) => {
  const [done, setDone] = useState<boolean>(false)
  const [uploadedDocId, setUploadedDocId] = useState<string>()
  const { setOpen, setClosingDisabled } = useContext(ModalContext)
  const queryClient = useQueryClient()
  const { extractAxiosError } = useErrorHandler()
  const { dictionary, direction, locale } = useDictionary()

  const upload = useMutation({
    mutationKey: ['document-upload'],
    mutationFn: uploadDocument,
    onError: extractAxiosError,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['documents-list'] })
      setUploadedDocId(res.file._id)
    },
  })

  const status = useQuery({
    enabled: !!uploadedDocId?.length && !done,
    queryKey: ['document-status', uploadedDocId || ''],
    queryFn: () =>
      docProcessingStatus({ params: uploadedDocId as string, lang: locale }),
    refetchInterval: 5000, // every 5 seconds
  })

  const clear = useCallback(() => {
    setOpen(false)
    upload.reset()
    setClosingDisabled(false)
    setUploadedDocId(undefined)
    if (window.location.href.includes('analysis') && done) {
      window.location.reload()
    }
    setDone(false)
  }, [done])

  const finish = async () => {
    setDone(true)
    queryClient.invalidateQueries({ queryKey: ['abnormalities'] })
    queryClient.invalidateQueries({ queryKey: ['details'] })
    queryClient.removeQueries({ queryKey: ['abnormalities'] })
    queryClient.removeQueries({ queryKey: ['details'] })
  }

  useEffect(() => {
    clear()
    return clear()
  }, [])

  useEffect(() => {
    if (status.isError && !!status.error) extractAxiosError(status.error)
  }, [status.isError, status.error])

  useEffect(() => {
    if (status.isSuccess && status.data?.status === 'done') finish()
  }, [status.isSuccess, status.data])

  useEffect(() => {
    setClosingDisabled(upload.isPending || status.data?.status === 'processing')
  }, [status.isSuccess, status.data, upload.isPending])

  return (
    <>
      {selfControl && (
        <Button
          type="button"
          className="px-5 text-sm items-center sm:text-md font-bold flex gap-x-2"
          onClick={() => setOpen(true)}
        >
          <span>{dictionary.overlays.uploadDocument.label}</span>
          <MdOutlineFileUpload className="w-6 h-6" />
        </Button>
      )}
      <Modal
        title={dictionary.overlays.uploadDocument.label}
        close={() => {
          clear()
          setOpen(false)
        }}
      >
        <div dir={direction}>
          {(upload.isError || status.isError) && (
            <Error dictionary={dictionary} />
          )}
          {upload.isSuccess && done && (
            <Success
              clear={clear}
              dictionary={dictionary}
              fileId={uploadedDocId as string}
            />
          )}
          {(upload.isPending || (upload.isSuccess && !done)) && (
            <UploadingAndProcessing dictionary={dictionary} />
          )}
          {upload.isIdle && (
            <SelectFile
              submit={(file) => upload.mutate({ params: file, lang: locale })}
            />
          )}
        </div>
      </Modal>
    </>
  )
}
