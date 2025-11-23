import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type abnormalitiesType = (
  _: IApiParams<string>
) => Promise<IAbnormalitiesPureDto>
export const abnormalities: abnormalitiesType = async ({
  lang,
  params: fileId,
}) => {
  const client = getAxiosClient(undefined, lang)
  const response = await client.post(urls.analysis.abnormalities, { fileId })
  return response.data
}

type detailsType = (_: IApiParams<string>) => Promise<Array<IDetailsDto>>
export const details: detailsType = async ({ lang, params: fileId }) => {
  const client = getAxiosClient(undefined, lang)
  const response = await client.post(urls.analysis.details, { fileId })
  return response.data
}
