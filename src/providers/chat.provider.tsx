'use client'

import { useQuery } from '@tanstack/react-query'
import { createContext, useEffect, useMemo, useReducer } from 'react'

import { useAppSelector } from '@/hooks/redux.hook'
import { useDictionary } from '@/hooks/use-dictionary'
import { getChatHistory } from '@/apis/services/chat.service'
import { ChatLoading } from '@/components/organisms/chat/loading'

interface IReducerState {
  chatHistory: IChatHistory[]
}

interface IContextState extends IReducerState {
  chatId: string
  dispatch: React.ActionDispatch<[action: ChatAction]>
}

const reducer = (state: IReducerState, action: ChatAction) => {
  switch (action.type) {
    case 'SET': {
      return {
        chatHistory: action.payload,
      } as IReducerState
    }
    case 'ADD_USER_CHAT':
      return {
        ...state,
        chatHistory: [
          ...state.chatHistory,
          { role: 'user', content: action.payload.query },
        ],
      } as IReducerState
    case 'ADD_ASSISTANT_CHAT':
      return {
        ...state,
        chatHistory: [
          ...state.chatHistory,
          { role: 'assistant', content: action.payload.answer },
        ],
      } as IReducerState
    default:
      throw new Error('Unknown action.')
  }
}

export const ChatContext = createContext<IContextState>({
  chatId: '',
  chatHistory: [],
  dispatch: () => undefined,
})

export const ChatProvider: React.FC<IChildren & { fileId: string }> = ({
  children,
  fileId,
}) => {
  const { locale } = useDictionary()
  const userState = useAppSelector((s) => s.userInfo)
  const [state, dispatch] = useReducer(reducer, { chatHistory: [] })

  const chatId = useMemo(() => {
    if (!!fileId && !!userState.info?._id) {
      return `${userState.info._id}/${fileId}`
    }
    return ''
  }, [fileId, userState.info])

  const history = useQuery({
    queryKey: ['history', chatId],
    queryFn: () =>
      getChatHistory({ lang: locale, params: { object_key: chatId } }),
    gcTime: 0,
    staleTime: 0,
    enabled: !!chatId,
  })

  useEffect(() => {
    if (!history.isSuccess) {
      return
    }
    if (
      Array.isArray(history.data?.history) &&
      history.data.history.length > 0
    ) {
      dispatch({ payload: history.data.history, type: 'SET' })
    } else {
      dispatch({
        payload: [{ role: 'assistant', content: history.data.initial_message }],
        type: 'SET',
      })
    }
  }, [history.data?.history, history.isSuccess])

  if (userState.isLoading || history.isPending) return <ChatLoading />
  if (userState.error) throw new Error(userState.error.message)
  if (history.error) throw new Error(history.error.message)

  return (
    <ChatContext.Provider
      value={{ chatHistory: state.chatHistory, chatId, dispatch }}
    >
      {children}
    </ChatContext.Provider>
  )
}
