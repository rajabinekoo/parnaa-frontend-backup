'use client'

import { useContext, useRef, useState } from 'react'

import { AxiosError } from 'axios'
import { toast } from 'react-toastify'
import { useMutation } from '@tanstack/react-query'

import { backendMessages } from '@/utils/messages'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { ChatContext } from '@/providers/chat.provider'
import { ChatInput } from '@/components/molecules/chat/chat-input'
import { refreshChat, sendChatPrompt } from '@/apis/services/chat.service'

export const ChatPrompt: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [limitReached, setLimitReached] = useState<boolean>(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const { locale } = useDictionary()
  const { extractAxiosError } = useErrorHandler()
  const { chatId, dispatch } = useContext(ChatContext)

  const send = useMutation({
    mutationKey: ['chat-prompt', chatId],
    mutationFn: sendChatPrompt,
    onError: (e) => {
      if (e instanceof AxiosError && e.status === 403) {
        setLimitReached(true)
      }
    },
  })

  const refresh = useMutation({
    mutationKey: ['chat-refresh', chatId],
    mutationFn: refreshChat,
    onSuccess: () => window.location.reload(),
    onError: () => toast.error(backendMessages[locale].internalServerError),
  })

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const reload = () => {
    refresh.mutate({ lang: locale, params: { conversation_id: chatId } })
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
      <ChatInput
        maxLength={120}
        onSend={submit}
        onRefresh={reload}
        loading={loading}
        limitReached={limitReached}
      />
      <div ref={bottomRef} />
    </>
  )
}
