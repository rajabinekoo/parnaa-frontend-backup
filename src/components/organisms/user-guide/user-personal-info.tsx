'use client'

import { useContext, useEffect } from 'react'

import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'

import { useDictionary } from '@/hooks/use-dictionary'
import { localizedPush } from '@/utils/tools/localizedPush'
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
  const { locale, dictionary } = useDictionary()
  const router = useRouter()
  const form = useForm({ resolver: zodResolver(userInfoStep1Schema(locale)) })

  const submit = (data: userInfoStep1SchemaType) => {
    setPersonal(data)
    localizedPush(router, locale, '/guide?step=2')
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
          {dictionary.guide.step1.title}
        </p>
      </div>
      <DateInput
        placeholder={dictionary.placeholders.birthdate}
        label={dictionary.guide.stepper.step1.label}
        control={form.control}
        name="birthday"
      />
      <UserGenderSelect control={form.control} name="gender" />
      <StepperButtons stepIndex={stepIndex} totalSteps={3} />
    </form>
  )
}
