'use client'

import { useId } from 'react'
import { twMerge } from 'tailwind-merge'
import { convertToEnglishDigits } from '@/utils/tools/persianNumber'

export const PhoneInput: React.FC<IInputProps> = ({
  className,
  error,
  label,
  placeholder = '9123456789',
  disabled,
  onChange,
  ...props
}) => {
  const id = useId()

  const defaultOnChange: React.ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    if (!!onChange) {
      event.target.value = convertToEnglishDigits(event.target.value)
      onChange(event)
    }
  }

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
          type="text"
          inputMode="numeric"
          disabled={disabled}
          placeholder={placeholder}
          className={twMerge(
            'w-full placeholder-gray-400/80 focus:outline-none',
            className
          )}
          onChange={defaultOnChange}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm font-medium pt-1">{error}</p>
      )}
    </div>
  )
}
