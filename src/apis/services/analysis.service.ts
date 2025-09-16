import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type abnormalitiesType = (_: string) => Promise<IAbnormalitiesPureDto>
export const abnormalities: abnormalitiesType = async (_) => {
  const client = getAxiosClient()
  const response = await client.post(urls.analysis.abnormalities)
  return response.data
}

type detailsType = (_: string) => Promise<Array<IDetailsDto>>
export const details: detailsType = async (_) => {
  const client = getAxiosClient()
  const response = await client.post(urls.analysis.details)
  return response.data
}
