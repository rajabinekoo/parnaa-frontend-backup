'use client'

import { twMerge } from 'tailwind-merge'
import { useContext, useRef } from 'react'
import { FiChevronDown } from 'react-icons/fi'

import { ChatContext } from '@/providers/chat.provider'
import { ChatResult } from '@/components/molecules/chat/chat-result'
import {
  useScrollToBottom,
  useShowScrollToBottom,
} from '@/hooks/scroll-chat-list'

export const ChatHistory: React.FC = () => {
  const { chatHistory } = useContext(ChatContext)
  const containerRef = useRef<HTMLDivElement>(null)
  const { ref: bottomRef, scrollToBottom } = useScrollToBottom(chatHistory)
  const showButton = useShowScrollToBottom(
    containerRef as React.RefObject<HTMLElement>,
    120
  )

  return (
    <section
      className="pt-28 pb-10 flex flex-col px-2 sm:px-5 gap-y-5"
      ref={containerRef}
    >
      {chatHistory.map((el, index) => (
        <ChatResult key={index} text={el.content} role={el.role} />
      ))}
      <div ref={bottomRef} />
      {showButton && (
        <button
          onClick={scrollToBottom}
          className={twMerge(
            'fixed bottom-4 right-4 bg-gray-500 hover:bg-gray-600 text-white p-2 md:p-3',
            'rounded-full shadow-lg transition-transform hover:scale-110'
          )}
          title="Scroll to bottom"
        >
          <FiChevronDown size={24} />
        </button>
      )}
    </section>
  )
}
