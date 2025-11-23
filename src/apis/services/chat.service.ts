import { urls } from "../urls"
import { getChatAxiosClient } from "../axios.client"

type getChatHistory = (_: IApiParams<IChatHistoryReqDto>) => Promise<IChatHistoryResDto>
export const getChatHistory: getChatHistory = async ({ params: body, lang }) => {
  const client = getChatAxiosClient(undefined, lang)
  const response = await client.post(urls.chat.history, body)
  return response.data
}