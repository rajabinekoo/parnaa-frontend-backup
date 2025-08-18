'use client'

import { DetailedHTMLProps, InputHTMLAttributes, useId } from 'react'
import { twMerge } from 'tailwind-merge'

interface IInputProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  error?: string
  label?: string
}

export const Input: React.FC<IInputProps> = ({
  className,
  error,
  label,
  type = 'text',
  ...props
}) => {
  const id = useId()

  return (
    <div>
      {label && (
        <label
          className="text-sm font-medium block pb-2 text-gray-500"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={twMerge(
          'border rounded-lg px-4 py-2 w-full disabled:bg-gray-50 placeholder-gray-400/80 focus:outline-none',
          !!error ? 'border-red-300' : 'border-zinc-300',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm font-medium pt-1">{error}</p>
      )}
    </div>
  )
}
