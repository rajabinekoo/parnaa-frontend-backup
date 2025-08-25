'use client'

import { useId, useRef, useMemo, useState, useEffect } from 'react'

import moment from 'moment'
import { twMerge } from 'tailwind-merge'
import { Calendar } from 'react-multi-date-picker'
import { MdOutlineDateRange } from 'react-icons/md'
import { Control, useController } from 'react-hook-form'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'

interface IInputProps {
  name: string
  label?: string
  control: Control
  disabled?: boolean
  className?: string
  displayDefaultValue?: boolean
}

export const DateInput: React.FC<IInputProps> = ({
  name,
  label,
  control,
  disabled,
  className,
  displayDefaultValue = false,
}) => {
  const id = useId()
  const inputWrapperRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState<boolean>(false)
  const [value, setValue] = useState<number | undefined>(
    displayDefaultValue ? moment().unix() * 1000 : undefined
  )
  const {
    field,
    fieldState: { error },
  } = useController({ name, control })

  const displayValue = useMemo(() => {
    if (!value || !field)
      return <span className="text-small">تاریخ تولد خود را انتخاب کنید</span>
    field.onChange(value)
    return new Intl.DateTimeFormat('fa-IR').format(new Date(value))
  }, [value, field])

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
            calendar={persian}
            locale={persian_fa}
            onChange={(dateObject) => {
              setOpen(false)
              setValue(Number(JSON.stringify(dateObject)))
            }}
          />
        </div>
      )}
    </div>
  )
}
