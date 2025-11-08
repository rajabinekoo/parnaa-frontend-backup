'use client'

import { useId, useRef, useMemo, useState, useEffect } from 'react'

import moment from 'moment'
import { twMerge } from 'tailwind-merge'
import { Calendar } from 'react-multi-date-picker'
import { MdOutlineDateRange } from 'react-icons/md'
import { Control, useController } from 'react-hook-form'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import {
  timeToPersianlocale,
  timeToGregorianLocale,
} from '@/utils/tools/persianTime'

interface IInputProps {
  name: string
  label?: string
  locale?: Locale
  disabled?: boolean
  className?: string
  control: Control<any>
  placeholder?: string
  displayDefaultValue?: boolean
}

export const DateInput: React.FC<IInputProps> = ({
  name,
  label,
  locale,
  control,
  disabled,
  className,
  placeholder,
  displayDefaultValue = false,
}) => {
  const id = useId()
  const inputWrapperRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState<boolean>(false)
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
    defaultValue: displayDefaultValue ? moment().unix() * 1000 : undefined,
  })

  const displayValue = useMemo(() => {
    if (!value) return <span className="text-small">{placeholder}</span>
    return locale === 'fa'
      ? timeToPersianlocale(value)
      : timeToGregorianLocale(value)
  }, [value, locale])

  useEffect(() => {
    if (!inputWrapperRef.current) return

    const handleClickOutside = (event: MouseEvent) => {
      if (!inputWrapperRef.current) return
      const clickInside = !inputWrapperRef.current.contains(
        event.target as Node
      )
      setOpen(!clickInside)
    }

    document.addEventListener('click', handleClickOutside)
    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [inputWrapperRef.current])

  return (
    <div ref={inputWrapperRef} className="relative">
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
          'flex items-center justify-start flex-nowrap gap-2',
          'cursor-pointer border w-full px-4 pb-2 pt-3 rounded-lg',
          !!error ? 'border-red-300' : 'border-zinc-300',
          disabled ? 'bg-gray-50' : '',
          className
        )}
      >
        <MdOutlineDateRange className="w-6 h-6" />
        <span>{displayValue}</span>
      </div>
      {!!error?.message && (
        <p className="text-red-500 text-sm font-medium pt-1">{error.message}</p>
      )}
      {open && (
        <div
          className={twMerge(
            'absolute',
            !label ? 'left-0 top-14' : 'left-0 top-21'
          )}
        >
          <Calendar
            value={value}
            calendar={locale === 'fa' ? persian : undefined}
            locale={locale === 'fa' ? persian_fa : undefined}
            onChange={(dateObject) => {
              setOpen(false)
              onChange(Number(JSON.stringify(dateObject)))
            }}
          />
        </div>
      )}
    </div>
  )
}
