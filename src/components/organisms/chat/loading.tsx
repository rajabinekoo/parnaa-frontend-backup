'use client'

import { ImSpinner2 } from 'react-icons/im'
import { useDictionary } from '@/hooks/use-dictionary'

export const ChatLoading: React.FC = () => {
  const { dictionary } = useDictionary()

  return (
    <div className="flex flex-col w-full h-[calc(100vh-72px)] items-center justify-center gap-7">
      <ImSpinner2 className="w-12 h-12 md:w-16 md:h-16 animate-spin" />
      <div className="flex flex-nowrap line-clamp-1 items-center gap-2">
        <p>{dictionary.auxiliary.downloadingChats}</p>
      </div>
    </div>
  )
}
