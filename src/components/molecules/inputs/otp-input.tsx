'use client'

import { twMerge } from 'tailwind-merge'
import {
  useMemo,
  useState,
  useEffect,
  useCallback,
  KeyboardEventHandler,
} from 'react'

const getInputId = (index: number) => `opt-${index}`

interface IOTPInputProps {
  length?: number
  error?: string
  disabled?: boolean
  onChange?: (value: string) => void
}

export const OTPInput: React.FC<IOTPInputProps> = ({
  disabled = false,
  length = 6,
  onChange,
  error,
}) => {
  const [values, setValues] = useState<Array<number | ''>>([])
  const [focusedInput, setFocusedInput] = useState<number>(0)

  const inputIds = useMemo(() => {
    const ids: string[] = []
    for (let i = 0; i < length; i++) {
      ids.push(getInputId(i))
    }
    return ids
  }, [length])

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = useCallback(
    (event) => {
      let nextIndex: number
      if (event.key === 'ArrowRight') {
        nextIndex = focusedInput + 1 >= length ? length - 1 : focusedInput + 1
      } else if (event.key === 'ArrowLeft') {
        nextIndex = focusedInput - 1 < 0 ? 0 : focusedInput - 1
      }
      // @ts-ignore
      setFocusedInput(nextIndex)
    },
    [focusedInput, length]
  )

  const onChangeInput: (
    _: number
  ) => React.ChangeEventHandler<HTMLInputElement> =
    (index: number) => (event) => {
      const value = Number(event.target.value?.trim?.())
      if (isNaN(value)) return

      const pureValue = event.target.value.trim()
      let nextIndex: number
      if (pureValue === '') {
        nextIndex = index - 1 < 0 ? 0 : index - 1
      } else {
        nextIndex = index + 1 >= length ? length - 1 : index + 1
      }
      setFocusedInput(nextIndex)

      const valuesCopy = [...values]
      if (pureValue === '') {
        valuesCopy[index] = ''
      } else {
        valuesCopy[index] = value % 10
      }
      setValues(valuesCopy)
      if (!!onChange) onChange(valuesCopy.join(''))
    }

  useEffect(() => {
    const input = document.getElementById(getInputId(focusedInput))
    if (!input) return
    input.focus()
  }, [focusedInput])

  return (
    <div className="overflow-x-auto" dir="ltr">
      <div className="flex flex-nowrap justify-center items-center gap-2 min-w-[260px]">
        {inputIds.map((id, index) => (
          <input
            id={id}
            key={id}
            type="text"
            disabled={disabled}
            onKeyDown={handleKeyDown}
            onChange={onChangeInput(index)}
            onFocus={() => setFocusedInput(index)}
            value={values[index]?.toString?.() || ''}
            className={twMerge(
              'border-2 border-gray-300 rounded-xl w-[34px] h-[38px] sm:w-[50px] sm:h-[50px]',
              'focus:outline-gray-400 p-1 text-center',
              !!error ? 'border-danger-300 focus:outline-danger-400' : '',
              disabled ? 'disabled:bg-gray-50' : ''
            )}
          />
        ))}
      </div>
      {!!error && (
        <p className="text-red-500 text-sm font-medium pt-3 text-center">
          {error}
        </p>
      )}
    </div>
  )
}
