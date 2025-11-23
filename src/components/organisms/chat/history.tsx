'use client'

import { useContext } from 'react'
import { ChatContext } from '@/providers/chat.provider'

export const ChatHistory: React.FC = () => {
  const { chatHistory } = useContext(ChatContext)

  console.log(chatHistory)

  return <p>ok</p>
}
