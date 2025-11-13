'use client'

import { FormEventHandler, useContext } from 'react'

import moment from 'moment'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { ModalProvider } from '@/providers/modal.provider'
import { DocumentUploader } from '../documents/upload-file-modal'
import { updateProfileService } from '@/apis/services/auth.service'
import { UserStepsContext } from '@/providers/user-steps-guide.provider'
import { UserInfoProviderContext } from '@/providers/user-info.provider'
import { StepperButtons } from '@/components/organisms/user-guide/user-guide-stepper'

export const UserUploadMedicalTest: React.FC = () => {
  const { stepIndex, physical, personal } = useContext(UserStepsContext)
  const { refetchUserInfo } = useContext(UserInfoProviderContext)
  const { push } = useRouter()
  const { locale, dictionary } = useDictionary()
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
      lang: locale,
      params: {
        birthDate,
        weight: Number(physical.weight),
        height: Number(physical.height),
        gender: personal.gender as gender,
      },
    })
  }

  return (
    <form onSubmit={onSubmit} className="w-full space-y-3 mt-10">
      <div className="pb-4 space-y-4">
        <p className="text-lg sm:text-xl font-semibold">
          {dictionary.guide.step3.title}
        </p>
        <p className="text-xs sm:text-small leading-relaxed">
          {dictionary.guide.step3.description}
        </p>
      </div>
      <ModalProvider>
        <DocumentUploader />
      </ModalProvider>
      <StepperButtons
        totalSteps={3}
        stepIndex={stepIndex}
        disabled={updateProfile.isPending}
        onClickPrevious={() => push('/guide?step=2')}
      />
    </form>
  )
}
