import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type abnormalitiesType = (_: string) => Promise<IAbnormalitiesPureDto>
export const abnormalities: abnormalitiesType = async (fileId) => {
  const client = getAxiosClient()
  const response = await client.post(urls.analysis.abnormalities, { fileId })
  return response.data
}

type detailsType = (_: string) => Promise<Array<IDetailsDto>>
export const details: detailsType = async (fileId) => {
  const client = getAxiosClient()
  const response = await client.post(urls.analysis.details, { fileId })
  return response.data
}
