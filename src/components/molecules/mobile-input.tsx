'use client'

import { DetailedHTMLProps, InputHTMLAttributes, useId } from 'react'
import { twMerge } from 'tailwind-merge'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import { Calendar } from 'react-multi-date-picker'

interface IInputProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  error?: string
  label?: string
}

export const MobileInput: React.FC<IInputProps> = ({
  className,
  error,
  label,
  type = 'text',
  placeholder = '9123456789',
  disabled,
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
        dir="ltr"
        className={twMerge(
          'border w-full px-4 pb-2 pt-3 rounded-lg flex items-center justify-start flex-nowrap gap-2',
          !!error ? 'border-red-300' : 'border-zinc-300',
          disabled ? 'bg-gray-50' : ''
        )}
      >
        <span>+98</span>
        <input
          id={id}
          type={type}
          disabled={disabled}
          placeholder={placeholder}
          className={twMerge(
            'w-full placeholder-gray-400/80 focus:outline-none',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm font-medium pt-1">{error}</p>
      )}
    </div>
  )
}
