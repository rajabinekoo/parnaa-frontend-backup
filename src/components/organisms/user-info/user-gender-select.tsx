'use client'

import { useId } from 'react'
import { twMerge } from 'tailwind-merge'
import { Control, useController } from 'react-hook-form'

import { BoySvg } from '@/components/atoms/boy-svg'
import { GirlSvg } from '@/components/atoms/girl-svg'

interface IUserGenderSelectProps {
  name: string
  label?: string
  control: Control<any>
}

export const UserGenderSelect: React.FC<IUserGenderSelectProps> = ({
  name,
  label,
  control,
}) => {
  const id = useId()
  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name, control })

  return (
    <section>
      {label && (
        <label
          className="text-sm font-medium block pb-2 text-gray-500"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <div className="flex gap-5 w-full">
        <button
          type="button"
          onClick={() => onChange('male')}
          className={twMerge(
            'aspect-square bg-boy w-full p-6 cursor-pointer rounded-xl overflow-hidden',
            'hover:border-2 hover:border-[#5699C5] hover:shadow-md',
            value === 'male' ? 'border-2 border-[#5699C5] shadow-md' : ''
          )}
        >
          <BoySvg className="w-full h-full" />
        </button>
        <button
          type="button"
          onClick={() => onChange('female')}
          className={twMerge(
            'aspect-square bg-girl w-full p-6 cursor-pointer rounded-xl overflow-hidden',
            'hover:border-2 hover:border-[#FF8030] hover:shadow-md',
            value === 'female' ? 'border-2 border-[#FF8030] shadow-md' : ''
          )}
        >
          <GirlSvg className="w-full h-full" />
        </button>
      </div>
      {!!error?.message && (
        <p className="text-red-500 text-sm font-medium pt-1">{error.message}</p>
      )}
    </section>
  )
}
