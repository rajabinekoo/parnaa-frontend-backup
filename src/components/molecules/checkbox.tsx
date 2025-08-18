'use client'

import { twMerge } from 'tailwind-merge'
import { DetailedHTMLProps, InputHTMLAttributes } from 'react'

interface ICheckboxProps
  extends DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  svgClassName?: string
  inputClassName?: string
  wrapperClassName?: string
}

export const Checkbox: React.FC<ICheckboxProps> = ({
  svgClassName,
  inputClassName,
  wrapperClassName,
  ...props
}) => {
  return (
    <div className={twMerge('group grid size-4 grid-cols-1', wrapperClassName)}>
      <input
        id="candidates"
        name="candidates"
        type="checkbox"
        className={twMerge(
          'col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-primary-500',
          'checked:bg-primary-500 indeterminate:border-primary-500 indeterminate:bg-primary-500 focus-visible:outline-2',
          'focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:border-gray-300',
          'disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto',
          inputClassName
        )}
        {...props}
      />
      <svg
        fill="none"
        viewBox="0 0 14 14"
        className={twMerge(
          'pointer-events-none col-start-1 row-start-1 size-3.5 self-center',
          'justify-self-center stroke-white group-has-disabled:stroke-gray-950/25',
          svgClassName
        )}
      >
        <path
          d="M3 8L6 11L11 3.5"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-0 group-has-checked:opacity-100"
        />
        <path
          d="M3 7H11"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-0 group-has-indeterminate:opacity-100"
        />
      </svg>
    </div>
  )
}
