'use client'

import { DateInput } from '@/components/molecules/date-input'
import { useForm } from 'react-hook-form'

export const UserInfoForm: React.FC = () => {
  const form = useForm()

  return (
    <section className="w-full">
      <DateInput label="تاریخ تولد" control={form.control} name="birthday" />
    </section>
  )
}
