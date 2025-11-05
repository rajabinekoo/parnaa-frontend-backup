'use client'

import { FormEventHandler, useContext } from 'react'

import moment from 'moment'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { updateProfileService } from '@/apis/services/auth.service'
import { UserStepsContext } from '@/providers/user-steps-guide.provider'
import { UserInfoProviderContext } from '@/providers/user-info.provider'
import { DocumentsList } from '@/components/organisms/documents/documents-list'
import { StepperButtons } from '@/components/organisms/user-guide/user-guide-stepper'

export const UserUploadMedicalTest: React.FC = () => {
  const { stepIndex, physical, personal } = useContext(UserStepsContext)
  const { refetchUserInfo } = useContext(UserInfoProviderContext)
  const { push } = useRouter()
  const { locale } = useDictionary()
  const { extractAxiosError } = useErrorHandler()

  const updateProfile = useMutation({
    mutationKey: ['update-profile'],
    mutationFn: updateProfileService,
    onSuccess: async () => {
      appToast('success', appMessage[locale].profileUpdate)
      await refetchUserInfo()
      push('/panel')
    },
    onError: extractAxiosError,
  })

  const onSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault()
    const birthDate = moment(personal.birthday).format('YYYY-MM-DD')
    updateProfile.mutate({
      birthDate,
      weight: Number(physical.weight),
      height: Number(physical.height),
      gender: personal.gender as gender,
    })
  }

  return (
    <form onSubmit={onSubmit} className="w-full space-y-3">
      <div className="pb-4 space-y-4">
        <p className="text-lg sm:text-xl font-semibold">
          یک یا چند نتیجه آزمایش خود را بارگذاری کنید
        </p>
        <p className="text-xs sm:text-small leading-relaxed">
          لطفاً مدارک پزشکی خود را بارگذاری کنید. فایل‌های شما کاملاً محرمانه
          بوده و پس از پایان گفت‌وگو حذف خواهند شد
        </p>
      </div>
      <DocumentsList />
      <StepperButtons
        totalSteps={3}
        stepIndex={stepIndex}
        disabled={updateProfile.isPending}
        onClickPrevious={() => push('/guide?step=2')}
      />
    </form>
  )
}
