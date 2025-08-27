'use client'

import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { Button } from '@/components/molecules/button'

const categories: string[] = [
  'وضعیت کلی سلامتی',
  'تغذیه و رژیم غذایی',
  'فعالیت فیزیکی و ورزش',
  'پیشنهادات مراجعه به پزشک متخصص',
]

export const PromptCategories: React.FC = () => {
  const [selected, setSelected] = useState<Record<number, boolean>>({})

  const handleOnClick = (index: number) => {
    setSelected({ ...selected, [index]: !selected[index] })
  }

  return (
    <section className="flex flex-nowrap gap-3 overflow-auto pb-2">
      {categories.map((category, index) => (
        <Button
          key={index}
          color="gray"
          className={twMerge(
            '!text-small text-nowrap',
            !selected[index] ? 'text-gray-600 bg-gray-50 hover:bg-gray-100' : ''
          )}
          onClick={() => handleOnClick(index)}
          variant={selected[index] ? 'contains' : 'ghost'}
        >
          {category}
        </Button>
      ))}
    </section>
  )
}
