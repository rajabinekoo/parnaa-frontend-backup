import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type abnormalitiesType = (_: string) => Promise<IAbnormalitiesPureDto>
export const abnormalities: abnormalitiesType = async (id) => {
  const client = getAxiosClient()
  const response = await client.post(urls.analysis.abnormalities)
  return response.data
}
