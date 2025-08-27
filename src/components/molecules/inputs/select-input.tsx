'use client'

import React, { useId } from 'react'
import { twMerge } from 'tailwind-merge'
import { Control } from 'react-hook-form'

interface ISelectInputProps
  extends React.DetailedHTMLProps<
    React.SelectHTMLAttributes<HTMLSelectElement>,
    any
  > {
  name: string
  error?: string
  label?: string
  defaultValue?: number
  icon?: React.JSX.Element
  items: Array<ISelectInputItem>
}

export const SelectInput: React.FC<ISelectInputProps> = ({
  icon,
  items,
  label,
  error,
  className,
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
        <select
          id={id}
          className={twMerge(
            'py-2 w-full disabled:bg-gray-50 placeholder-gray-400/80 focus:outline-none',
            !!error ? 'border-red-300' : 'border-zinc-300',
            className
          )}
          {...props}
        >
          {items.map((item, index) => (
            <option key={index} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        {icon}
      </div>
      {error && (
        <p className="text-red-500 text-sm font-medium pt-1">{error}</p>
      )}
    </div>
  )
}
