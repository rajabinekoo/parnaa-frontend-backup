import { urls } from '@/apis/urls'
import { defaultLimit } from '@/utils/configs'
import { getAxiosClient } from '@/apis/axios.client'

type getFilesListType = (_?: IPagination) => Promise<IListRes<IFile>>
export const getFilesList: getFilesListType = async (params) => {
  const page = Number(params?.page || 1)
  const limit = Number(params?.limit || defaultLimit)
  const client = getAxiosClient()
  const response = await client.get(urls.files.list, {
    params: { page, limit },
  })
  return response.data
}

type uploadDocumentType = (_: File) => Promise<IUploadDocumentResDto>
export const uploadDocument: uploadDocumentType = async (file) => {
  const client = getAxiosClient(true)
  const form = new FormData()
  form.append('file', file)
  const response = await client.post(urls.files.upload, form)
  return response.data
}

type docProcessingStatusType = (_: string) => Promise<IFilesStatus>
export const docProcessingStatus: docProcessingStatusType = async (id) => {
  const client = getAxiosClient(false)
  const response = await client.get(urls.files.status)
  return response.data
}
