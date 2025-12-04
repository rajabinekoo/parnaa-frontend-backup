'use client'

import React, { useState, useRef, useEffect, useContext } from 'react'

import { toast } from 'react-toastify'
import { twMerge } from 'tailwind-merge'
import { CgSpinner } from 'react-icons/cg'
import { FiArrowUp } from 'react-icons/fi'
import { RiAlertFill } from 'react-icons/ri'
import { MdOutlineRefresh } from 'react-icons/md'

import { backendMessages } from '@/utils/messages'
import { useMutation } from '@tanstack/react-query'
import { useDictionary } from '@/hooks/use-dictionary'
import { ChatContext } from '@/providers/chat.provider'
import { refreshChat } from '@/apis/services/chat.service'

interface ChatInputProps {
  placeholder?: string
  maxLength?: number
  loading?: boolean
  limitReached?: boolean
  onRefresh: () => void
  onSend: (text: string) => void
}

export const ChatInput: React.FC<ChatInputProps> = ({
  placeholder,
  maxLength = 120,
  loading = false,
  limitReached = false,
  onSend,
  onRefresh
}) => {
  const [text, setText] = useState<string>('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const { locale, dictionary } = useDictionary()
  const { chatId } = useContext(ChatContext)

  const refresh = useMutation({
    mutationKey: ['chat-refresh', chatId],
    mutationFn: refreshChat,
    onError: () => toast.error(backendMessages[locale].internalServerError),
  })

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= maxLength) setText(e.target.value)
  }

  const handleSend = () => {
    if (text.trim() === '') return
    onSend(text.trim())
    setText('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '0px'
      const scrollHeight = textareaRef.current.scrollHeight
      textareaRef.current.style.height = scrollHeight + 'px'
    }
  }, [text])

  const remaining = maxLength - text.length
  const isOverLimit = remaining <= 0

  return (
    <div className="flex flex-col gap-1 w-full p-3 bg-white/5 rounded-xl border border-gray-300 shadow-prompt">
      <div className="flex items-end gap-3 w-full">
        <textarea
          ref={textareaRef}
          value={text}
          disabled={loading || limitReached}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || dictionary.placeholders.chat}
          className={twMerge(
            'flex-1 resize-none text-sm rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-gray-200 placeholder:text-gray-400',
            'scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800'
          )}
        />
        {limitReached ? (
          <button
            onClick={onRefresh}
            disabled={loading}
            className={twMerge(
              'flex items-center justify-center p-3 rounded-full transition-colors self-end',
              loading
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600'
            )}
          >
            <MdOutlineRefresh className="text-white w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleSend}
            disabled={text.trim() === '' || loading}
            className={twMerge(
              'flex items-center justify-center p-3 rounded-full transition-colors self-end',
              text.trim() === '' || loading
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600'
            )}
          >
            <FiArrowUp className="text-white" />
          </button>
        )}
      </div>
      <div
        className={twMerge(
          'text-xs text-gray-400 mt-2 space-x-1',
          locale === 'fa' ? 'text-right' : 'text-left',
          loading || limitReached ? 'hidden' : 'block'
        )}
      >
        <span className={twMerge(isOverLimit ? 'text-red-400' : '')}>
          {remaining}
        </span>
        <span className={twMerge(isOverLimit ? 'text-red-400' : '')}>
          {dictionary.placeholders.chatLimit}
        </span>
      </div>
      <div
        className={twMerge(
          'text-xs text-gray-400 mt-2 space-x-1',
          locale === 'fa' ? 'text-right' : 'text-left',
          loading ? 'flex items-center' : 'hidden'
        )}
      >
        <span>{dictionary.chat.chatLoading}</span>
        <CgSpinner className="w-5 h-5 animate-spin" />
      </div>
      <div
        className={twMerge(
          'text-xs text-gray-500 mt-2 space-x-1',
          locale === 'fa' ? 'text-right' : 'text-left',
          limitReached ? 'block' : 'hidden'
        )}
      >
        <div className="flex items-center gap-x-2">
          <RiAlertFill className="w-6 h-6 fill-amber-600/50" />
          <p>{dictionary.chat.limitReach.title}</p>
        </div>
        <p className="mt-3">{dictionary.chat.limitReach.description}</p>
      </div>
    </div>
  )
}
