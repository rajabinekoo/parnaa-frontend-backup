import { urls } from '../urls'
import { getChatAxiosClient } from '../axios.client'

type getChatHistory = (
  _: IApiParams<IChatHistoryReqDto>
) => Promise<IChatHistoryResDto>
export const getChatHistory: getChatHistory = async ({
  params: body,
  lang,
}) => {
  const client = getChatAxiosClient(undefined, lang)
  const response = await client.post(urls.chat.history, body)
  return response.data
}

type sendChatPrompt = (_: IApiParams<IPromptReqDto>) => Promise<IPromptResDto>
export const sendChatPrompt: sendChatPrompt = async ({
  params: body,
  lang,
}) => {
  const client = getChatAxiosClient(undefined, lang)
  const response = await client.post(urls.chat.prompt, body)
  return response.data
}

type refreshChat = (_: IApiParams<IChatRefreshDto>) => Promise<IPromptResDto>
export const refreshChat: refreshChat = async ({
  params: body,
  lang,
}) => {
  const client = getChatAxiosClient(undefined, lang)
  const response = await client.post(urls.chat.refresh, body)
  return response.data
}
