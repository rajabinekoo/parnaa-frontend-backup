'use client'

import { useContext, useEffect } from 'react'

import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'

import { DateInput } from '@/components/molecules/inputs/date-input'
import { UserStepsContext } from '@/providers/user-steps-guide.provider'
import { StepperButtons } from '@/components/organisms/user-guide/user-guide-stepper'
import { UserGenderSelect } from '@/components/organisms/user-guide/user-gender-select'
import {
  userInfoStep1Schema,
  userInfoStep1SchemaType,
} from '@/utils/validations/user-guide.validation'

export const UserPersonalInfoForm: React.FC = () => {
  const { personal, setPersonal, stepIndex } = useContext(UserStepsContext)
  const form = useForm({ resolver: zodResolver(userInfoStep1Schema) })
  const { push } = useRouter()

  const submit = (data: userInfoStep1SchemaType) => {
    setPersonal(data)
    push('/guide?step=2')
  }

  useEffect(() => {
    const hasPersonalData = Object.values(personal).filter(Boolean).length > 0
    if (!hasPersonalData) return
    const values = form.getValues()
    const hasValue = Object.values(values).filter(Boolean).length > 0
    if (hasValue) return
    form.reset(personal)
  }, [personal, form])

  return (
    <form onSubmit={form.handleSubmit(submit)} className="w-full space-y-6">
      <div className="pb-4">
        <p className="text-lg sm:text-xl font-semibold">
          مشخصات اولیه خود را وارد کنید
        </p>
      </div>
      <DateInput label="تاریخ تولد" control={form.control} name="birthday" />
      <UserGenderSelect control={form.control} name="gender" />
      <StepperButtons stepIndex={stepIndex} totalSteps={3} />
    </form>
  )
}
