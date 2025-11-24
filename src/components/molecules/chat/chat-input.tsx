'use client'

import React, { useState, useRef, useEffect } from 'react'
import { twMerge } from 'tailwind-merge'
import { FiArrowUp } from 'react-icons/fi'
import { useDictionary } from '@/hooks/use-dictionary'
import { CgSpinner } from 'react-icons/cg'

interface ChatInputProps {
  placeholder?: string
  maxLength?: number
  loading?: boolean
  onSend: (text: string) => void
}

export const ChatInput: React.FC<ChatInputProps> = ({
  placeholder,
  maxLength = 120,
  loading = false,
  onSend,
}) => {
  const [text, setText] = useState<string>('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const { dictionary, locale } = useDictionary()

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '0px'
      const scrollHeight = textareaRef.current.scrollHeight
      textareaRef.current.style.height = scrollHeight + 'px'
    }
  }, [text])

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

  const remaining = maxLength - text.length
  const isOverLimit = remaining <= 0

  return (
    <div className="flex flex-col gap-1 w-full p-3 bg-white/5 rounded-xl border border-gray-300 shadow-prompt">
      <div className="flex items-end gap-3 w-full">
        <textarea
          ref={textareaRef}
          value={text}
          disabled={loading}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || dictionary.placeholders.chat}
          className={twMerge(
            'flex-1 resize-none text-sm rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-gray-200 placeholder:text-gray-400',
            'scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800'
          )}
        />
        <button
          onClick={handleSend}
          disabled={text.trim() === '' || loading}
          className={twMerge(
            'flex items-center justify-center p-3 rounded-full transition-colors self-end',
            text.trim() === ''
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-primary-500 hover:bg-primary-600'
          )}
        >
          <FiArrowUp className="text-white" />
        </button>
      </div>
      <div
        className={twMerge(
          'text-xs text-gray-400 mt-2 space-x-1',
          locale === 'fa' ? 'text-right' : 'text-left',
          loading ? 'hidden' : 'block'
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
        <span>{dictionary.auxiliary.chatLoading}</span>
        <CgSpinner className='w-5 h-5 animate-spin' />
      </div>
    </div>
  )
}
