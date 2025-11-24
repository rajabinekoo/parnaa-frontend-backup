'use client'

import { useContext, useRef, useState } from 'react'
import { useMutation } from '@tanstack/react-query'

import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { ChatContext } from '@/providers/chat.provider'
import { sendChatPrompt } from '@/apis/services/chat.service'
import { ChatInput } from '@/components/molecules/chat/chat-input'

export const ChatPrompt: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const { locale } = useDictionary()
  const { extractAxiosError } = useErrorHandler()
  const { chatId, dispatch } = useContext(ChatContext)

  const send = useMutation({
    mutationKey: ['chat-prompt', chatId],
    mutationFn: sendChatPrompt,
  })

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const submit = async (query: string) => {
    setLoading(() => true)
    try {
      dispatch({
        type: 'ADD_USER_CHAT',
        payload: { conversation_id: chatId, query },
      })
      scrollToBottom()
      const response = await send.mutateAsync({
        lang: locale,
        params: { conversation_id: chatId, query },
      })
      dispatch({
        type: 'ADD_ASSISTANT_CHAT',
        payload: { ...response },
      })
      scrollToBottom()
    } catch (error) {
      extractAxiosError(error)
    }
    setLoading(() => false)
  }

  return (
    <>
      <ChatInput maxLength={120} onSend={submit} loading={loading} />
      <div ref={bottomRef} />
    </>
  )
}
