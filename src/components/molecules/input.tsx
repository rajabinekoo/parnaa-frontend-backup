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
  icon?: React.JSX.Element
}

export const Input: React.FC<IInputProps> = ({
  className,
  error,
  label,
  icon,
  type = 'text',
  disabled = false,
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
      <div
        className={twMerge(
          'border rounded-lg w-full flex flex-nowrap gap-2 items-center px-4',
          !!error ? 'border-red-300' : 'border-zinc-300',
          disabled ? 'bg-gray-50' : '',
          className
        )}
      >
        <input
          id={id}
          type={type}
          className={twMerge(
            'py-2 w-full disabled:bg-gray-50 placeholder-gray-400/80 focus:outline-none',
            !!error ? 'border-red-300' : 'border-zinc-300',
            className
          )}
          {...props}
        />
        {icon}
      </div>
      {error && (
        <p className="text-red-500 text-sm font-medium pt-1">{error}</p>
      )}
    </div>
  )
}
