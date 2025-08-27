'use client'

import { useContext } from 'react'
import { useRouter } from 'next/navigation'

import { UserInfoContext } from '@/providers/user-info.provider'
import { DocumentsManagement } from '@/components/organisms/documents/documents-management'
import { StepperButtons } from '@/components/organisms/user-info/user-info-stepper'

export const UserUploadMedicalTest: React.FC = () => {
  const { stepIndex } = useContext(UserInfoContext)
  const { push } = useRouter()

  return (
    <form className="w-full space-y-3">
      <div className="pb-4 space-y-4">
        <p className="text-lg sm:text-xl font-semibold">
          یک یا چند نتیجه آزمایش خود را بارگذاری کنید
        </p>
        <p className="text-xs sm:text-small leading-relaxed">
          لطفاً مدارک پزشکی خود را بارگذاری کنید. فایل‌های شما کاملاً محرمانه
          بوده و پس از پایان گفت‌وگو حذف خواهند شد
        </p>
      </div>
      <DocumentsManagement />
      <StepperButtons
        stepIndex={stepIndex}
        totalSteps={3}
        onClickPrevious={() => push('/user-info?step=2')}
      />
    </form>
  )
}
