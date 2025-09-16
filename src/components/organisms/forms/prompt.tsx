'use client'

import { FiArrowUp } from 'react-icons/fi'
import { Button } from '@/components/molecules/button'

interface IPromptProps extends IChildren {
  disabled?: boolean
}

export const Prompt: React.FC<IPromptProps> = ({ children, disabled = false }) => {
  return (
    <section className="bg-white px-4 py-5 rounded-xl shadow-prompt mt-10 w-full space-y-4">
      {children}
      <div className="bg-gray-50 px-3 py-2 rounded-lg flex flex-nowrap items-center gap-2">
        <input
          className="placeholder:text-gray-400 px-2 py-3 focus:outline-none w-full"
          placeholder="تایپ کنید ..."
          disabled={disabled}
        />
        <Button disabled={disabled} className="px-2 py-2">
          <FiArrowUp className="w-6 h-6" />
        </Button>
      </div>
    </section>
  )
}
