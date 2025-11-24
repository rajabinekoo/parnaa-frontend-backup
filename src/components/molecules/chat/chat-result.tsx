'use client'

import { twMerge } from 'tailwind-merge'

function chatToHtml(text: string) {
  if (!text) return ''

  let safe = text.replace(/</g, '&lt;').replace(/>/g, '&gt;')

  safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

  safe = safe.replace(/^\* (.*)$/gm, '<ul><li>$1</li></ul>')

  safe = safe.replace(/<\/ul>\s*<ul>/g, '')

  safe = safe.replace(/\n/g, '<br>')

  return safe
}

interface IChatResultProps {
  text: string
  role: Role
}

export const ChatResult: React.FC<IChatResultProps> = ({ role, text }) => {
  return (
    <div
      className={twMerge(
        role === 'user'
          ? 'bg-gray-200 w-fit max-w-[1000px] inline-block p-2 rounded-md'
          : 'w-fit inline-block p-2 rounded-md'
      )}
    >
      <div
        className="prose prose-lg max-w-none leading-relaxed"
          style={{ lineHeight: 1.8 }}
dangerouslySetInnerHTML={{ __html: chatToHtml(text) }}
      />
    </div>
  )
}
