'use client'

import { useContext } from 'react'
import { useRouter } from 'next/navigation'

import { UserInfoContext } from '@/providers/user-info.provider'
import { StepperButtons } from '@/components/molecules/user-info/user-info-stepper'

export const UserUploadMedicalTest: React.FC = () => {
  const { stepIndex } = useContext(UserInfoContext)
  const { push } = useRouter()
  // const form = useForm({ resolver: zodResolver(userInfoStep1Schema) })

  // const submit = (data: userInfoStep1SchemaType) => {
  //   setPersonal(data)
  //   push('/user-info?step=2')
  // }

  // useEffect(() => {
  //   const hasPersonalData = Object.values(personal).filter(Boolean).length > 0
  //   if (!hasPersonalData) return
  //   const values = form.getValues()
  //   const hasValue = Object.values(values).filter(Boolean).length > 0
  //   if (hasValue) return
  //   form.reset(personal)
  // }, [personal, form])

  return (
    <form className="w-full space-y-6">
      {/*<form onSubmit={form.handleSubmit(submit)} className="w-full space-y-6">*/}
      <div className="pb-4 space-y-4">
        <p className="text-lg sm:text-xl font-semibold">
          یک یا چند نتیجه آزمایش خود را بارگذاری کنید
        </p>
        <p className="text-xs sm:text-small leading-relaxed">
          لطفاً مدارک پزشکی خود را بارگذاری کنید. فایل‌های شما کاملاً محرمانه
          بوده و پس از پایان گفت‌وگو حذف خواهند شد
        </p>
      </div>
      <StepperButtons
        stepIndex={stepIndex}
        totalSteps={3}
        onClickPrevious={() => push('/user-info?step=2')}
      />
    </form>
  )
}
