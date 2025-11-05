'use client'

import { CgSpinner } from 'react-icons/cg'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { useMemo, useState, useContext, FormEventHandler } from 'react'

import { appToast } from '@/utils/toast'
import { useOtpTimer } from '@/hooks/otp.hook'
import { setSession } from '@/utils/tools/session'
import { OtpContext } from '@/providers/otp.provider'
import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { mobileNumberTruncate } from '@/utils/tools/truncate'
import { OTPInput } from '@/components/molecules/inputs/otp-input'
import { UserInfoProviderContext } from '@/providers/user-info.provider'
import {
  verifyOtpService,
  requestOtpService,
} from '@/apis/services/auth.service'
import {
  appMessage,
  backendMessages,
  validationMessage,
} from '@/utils/messages'

interface IOtpConfirmationFormProps {
  length?: number
}

const otpTimeout = Number(process.env.NEXT_PUBLIC_CONFIRM_TIMEOUT || 120)

export const OtpConfirmationForm: React.FC<IOtpConfirmationFormProps> = ({
  length = 6,
}) => {
  const [code, setCode] = useState<string>('')
  const [error, setError] = useState<string>('')
  const { action, mobile } = useContext(OtpContext)
  const { refetchUserInfo } = useContext(UserInfoProviderContext)
  const { minutes, seconds, reset, isExpired } = useOtpTimer(otpTimeout)
  const { push } = useRouter()
  const { locale } = useDictionary()
  const { extractAxiosError } = useErrorHandler()

  const verifyOtp = useMutation({
    mutationKey: ['verify-otp'],
    mutationFn: verifyOtpService,
    onSuccess: async (data) => {
      setSession(data.access_token)
      appToast('success', appMessage[locale].auth)
      await refetchUserInfo()
      if (action === 'login') window.location.href = '/panel'
      else window.location.href = '/guide'
    },
    onError: extractAxiosError,
  })

  const requestOtp = useMutation({
    mutationKey: ['request-otp-confirm'],
    mutationFn: requestOtpService,
    onSuccess: () => {
      appToast('success', appMessage[locale].sentOtp)
      reset()
    },
    onError: extractAxiosError,
  })

  const onChange = (code: string) => {
    setCode(code)
    setError('')
  }

  const onSubmit = async (code: string) => {
    if (!mobile?.length) {
      setError(backendMessages.internalServerError)
      return false
    }
    if (code.length !== length) {
      setError(validationMessage.code(length.toString()))
      return false
    }
    try {
      await verifyOtp.mutateAsync({ code, mobile })
      return true
    } catch (error) {
      extractAxiosError(error)
      verifyOtp.reset()
      return false
    }
  }

  const onFormSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    onSubmit(code)
  }

  const resend = () => {
    if (!mobile) return
    if (verifyOtp.isPending) return
    if (requestOtp.isPending) return
    requestOtp.mutate({ mobile })
  }

  const isLoading = useMemo(() => {
    return verifyOtp.isPending
  }, [verifyOtp.isPending])

  return (
    <main>
      <h2 className="font-bold text-xl text-center">رمز یکبار مصرف</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3 space-x-1">
        <span>کد 6 رقمی ارسال شده به شماره</span>
        <span dir="ltr">{mobileNumberTruncate(mobile)}</span>
        <span>را وارد کنید.</span>
      </p>
      <form onSubmit={onFormSubmit} className="space-y-3">
        <div className="pt-10 pb-8 space-y-4">
          <OTPInput
            error={error}
            length={length}
            disabled={isExpired}
            onChange={onChange}
            onSubmit={onSubmit}
          />
          <div className="text-center text-gray-500 text-small space-x-1">
            <span>کدی دریافت نکردید؟ ارسال مجدد در</span>
            {isExpired ? (
              <span
                className="text-primary-700 hover:underline cursor-pointer"
                onClick={resend}
              >
                ارسال مجدد
              </span>
            ) : (
              <>
                <span>
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </span>
                <span>دقیقه.</span>
              </>
            )}
          </div>
        </div>
        <Button
          type="submit"
          disabled={isLoading || isExpired}
          className="font-semibold w-full py-3 flex items-center justify-center gap-2"
        >
          <span>ثبت</span>
          {isLoading && <CgSpinner className="w-6 h-6 animate-spin" />}
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p> شماره متعلق به شما نیست؟</p>
          <button
            onClick={() =>
              action === 'registration' ? push('/registration') : push('/login')
            }
            type="button"
          >
            <p className="text-primary-600 hover:underline">
              ویرایش شماره موبایل
            </p>
          </button>
        </div>
      </form>
    </main>
  )
}
