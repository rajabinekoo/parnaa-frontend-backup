import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type getFilesListType = () => Promise<IListRes<IFile>>
export const getFilesList: getFilesListType = async () => {
  const client = getAxiosClient()
  const response = await client.get(urls.files.list)
  return response.data
}

type uploadFilesListType = (_: Array<File>) => Promise<void>
export const uploadFilesList: uploadFilesListType = async (files) => {
  const client = getAxiosClient(true)
  await Promise.all(
    files.map(async (file) => {
      const form = new FormData()
      form.append('file', file)
      return client.post(urls.files.upload, form)
    })
  )
}
