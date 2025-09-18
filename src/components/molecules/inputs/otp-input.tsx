'use client'

import {
  useRef,
  useMemo,
  useState,
  useEffect,
  useCallback,
  KeyboardEventHandler,
} from 'react'

import { twMerge } from 'tailwind-merge'
import { convertToEnglishDigits } from '@/utils/tools/persianNumber'

interface IOTPInputProps {
  length?: number
  error?: string
  disabled?: boolean
  onChange?: (value: string) => void
  onSubmit?: (value: string) => Promise<boolean>
}

export const OTPInput: React.FC<IOTPInputProps> = ({
  disabled = false,
  length = 6,
  onChange,
  onSubmit,
  error,
}) => {
  const [values, setValues] = useState<string[]>(() => Array(length).fill(''))
  const [focusedInput, setFocusedInput] = useState<number>(0)
  const [autoSubmitTried, setAutoSubmitTried] = useState<boolean>(false)

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const inputIds = useMemo(
    () => Array.from({ length }, (_, i) => `otp-${i}`),
    [length]
  )

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = useCallback(
    (event) => {
      if (event.key === 'ArrowRight') {
        setFocusedInput((i) => Math.min(i + 1, length - 1))
      } else if (event.key === 'ArrowLeft') {
        setFocusedInput((i) => Math.max(i - 1, 0))
      } else if (event.key === 'Backspace') {
        if (values[focusedInput] === '') {
          setFocusedInput((i) => Math.max(i - 1, 0))
        }
      }
    },
    [focusedInput, length, values]
  )

  const onChangeInput =
    (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
      let inputValue = event.target.value.trim()
      inputValue = convertToEnglishDigits(inputValue)

      const digit = inputValue.replace(/\D/g, '').slice(0, 1)

      const valuesCopy = [...values]
      valuesCopy[index] = digit
      setValues(valuesCopy)

      if (digit && index < length - 1) {
        setFocusedInput(index + 1)
      }

      const joined = valuesCopy.join('')
      onChange?.(joined)

      if (joined.length === length && !autoSubmitTried) {
        onSubmit?.(joined).then((success) => {
          if (!success) {
            setAutoSubmitTried(true)
          }
        })
      }
    }

  const handlePaste =
    (index: number) => (event: React.ClipboardEvent<HTMLInputElement>) => {
      event.preventDefault()
      let pasted = event.clipboardData.getData('text')
      pasted = convertToEnglishDigits(pasted).replace(/\D/g, '')

      if (!pasted) return

      const chars = pasted.slice(0, length).split('')
      const valuesCopy = [...values]

      for (let i = 0; i < chars.length; i++) {
        const pos = index + i
        if (pos < length) {
          valuesCopy[pos] = chars[i]
        }
      }

      setValues(valuesCopy)
      const joined = valuesCopy.join('')
      onChange?.(joined)

      setFocusedInput(Math.min(index + chars.length - 1, length - 1))

      if (joined.length === length && !autoSubmitTried) {
        onSubmit?.(joined).then((success) => {
          if (!success) {
            setAutoSubmitTried(true)
          }
        })
      }
    }

  useEffect(() => {
    inputRefs.current[focusedInput]?.focus()
  }, [focusedInput])

  return (
    <div className="overflow-x-auto" dir="ltr">
      <div className="flex flex-nowrap justify-center items-center gap-2 min-w-[260px]">
        {inputIds.map((id, index) => (
          <input
            id={id}
            key={id}
            type="text"
            inputMode="numeric"
            maxLength={1}
            disabled={disabled}
            ref={(el) => (inputRefs.current[index] = el) as any}
            onKeyDown={handleKeyDown}
            onChange={onChangeInput(index)}
            onPaste={handlePaste(index)}
            onFocus={() => setFocusedInput(index)}
            value={values[index]}
            className={twMerge(
              'border-2 border-gray-300 rounded-xl w-[34px] h-[38px] sm:w-[50px] sm:h-[50px]',
              'focus:outline-gray-400 p-1 text-center',
              error ? 'border-danger-300 focus:outline-danger-400' : '',
              disabled ? 'disabled:bg-gray-50' : ''
            )}
          />
        ))}
      </div>
      {error && (
        <p className="text-red-500 text-sm font-medium pt-3 text-center">
          {error}
        </p>
      )}
    </div>
  )
}
