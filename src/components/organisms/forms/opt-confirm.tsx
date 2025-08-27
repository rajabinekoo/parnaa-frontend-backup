'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/molecules/button'

const getInputId = (index: number) => `opt-${index}`

interface IOtpConfirmationFormProps {
  length?: number
}

export const OtpConfirmationForm: React.FC<IOtpConfirmationFormProps> = ({
  length = 6,
}) => {
  const { back } = useRouter()
  const [values, setValues] = useState<Array<number | ''>>([])
  const [focusedInput, setFocusedInput] = useState<number>(0)

  const inputIds = useMemo(() => {
    const ids: string[] = []
    for (let i = 0; i < length; i++) {
      ids.push(getInputId(i))
    }
    return ids
  }, [length])

  const onChangeInput: (
    _: number
  ) => React.ChangeEventHandler<HTMLInputElement> =
    (index: number) => (event) => {
      const pureValue = event.target.value.trim()
      let nextIndex: number = 0
      if (pureValue === '') {
        nextIndex = index - 1 < 0 ? 0 : index - 1
      } else {
        nextIndex = index + 1 >= length ? length - 1 : index + 1
      }
      setFocusedInput(nextIndex)

      const value = Number(event.target.value?.trim?.())
      if (isNaN(value)) return

      const valuesCopy = [...values]
      if (pureValue === '') {
        valuesCopy[index] = ''
      } else {
        valuesCopy[index] = value % 10
      }
      setValues(valuesCopy)
    }

  useEffect(() => {
    const input = document.getElementById(getInputId(focusedInput))
    if (!input) return
    input.focus()
  }, [focusedInput])

  return (
    <section className="space-y-3">
      <div className="pt-10 pb-8 space-y-4">
        <div
          className="flex flex-nowrap overflow-x-auto justify-center items-center gap-2"
          dir="ltr"
        >
          {inputIds.map((id, index) => (
            <input
              id={id}
              key={id}
              type="text"
              onChange={onChangeInput(index)}
              onFocus={() => setFocusedInput(index)}
              value={values[index]?.toString?.() || ''}
              className="border-2 border-gray-300 rounded-xl w-[50px] h-[50px] focus:outline-gray-400 p-1 text-center"
            />
          ))}
        </div>
        <p className="text-center text-gray-500 text-small">
          کدی دریافت نکردید؟ ارسال مجدد در 3:50 دقیقه.
        </p>
      </div>
      <Button type="submit" className="font-semibold w-full py-3">
        ثبت
      </Button>
      <div className="flex flex-nowrap justify-center items-center text-small gap-2">
        <p> شماره متعلق به شما نیست؟</p>
        <button onClick={() => back()}>
          <p className="text-primary-600 hover:underline">
            ویرایش شماره موبایل
          </p>
        </button>
      </div>
    </section>
  )
}
