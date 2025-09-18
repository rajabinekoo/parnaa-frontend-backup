'use client'

import { useContext, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'

import { UserStepsContext } from '@/providers/user-steps-guide.provider'
import { NumericInput } from '@/components/molecules/inputs/numerix-input'
import { StepperButtons } from '@/components/organisms/user-guide/user-guide-stepper'
import {
  userInfoStep2Schema,
  userInfoStep2SchemaType,
} from '@/utils/validations/user-guide.validation'

export const UserPhysicalInfoForm: React.FC = () => {
  const { physical, setPhysical, stepIndex } = useContext(UserStepsContext)
  const form = useForm({ resolver: zodResolver(userInfoStep2Schema) })
  const { push } = useRouter()

  const submit = (data: userInfoStep2SchemaType) => {
    setPhysical(data)
    push('/guide?step=3')
  }

  useEffect(() => {
    const hasPersonalData = Object.values(physical).filter(Boolean).length > 0
    if (!hasPersonalData) return
    const values = form.getValues()
    const hasValue = Object.values(values).filter(Boolean).length > 0
    if (hasValue) return
    form.reset(physical)
  }, [physical, form])

  return (
    <form onSubmit={form.handleSubmit(submit)} className="w-full space-y-4">
      <div className="pb-6">
        <p className="text-lg sm:text-xl font-semibold">
          قد و وزن خود را وارد کنید
        </p>
      </div>
      <NumericInput
        label="قد"
        dir="ltr"
        {...form.register('height')}
        error={form.formState.errors.height?.message}
        icon={<p className="text-gray-500">cm</p>}
      />
      <NumericInput
        label="وزن"
        dir="ltr"
        {...form.register('weight')}
        error={form.formState.errors.weight?.message}
        icon={<p className="text-gray-500">kg</p>}
      />
      <StepperButtons
        stepIndex={stepIndex}
        totalSteps={3}
        onClickPrevious={() => push('/guide')}
      />
    </form>
  )
}
