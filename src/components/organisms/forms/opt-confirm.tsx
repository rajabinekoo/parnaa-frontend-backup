'use client'

import { CgSpinner } from 'react-icons/cg'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import {
  useMemo,
  useState,
  useEffect,
  useContext,
  FormEventHandler,
} from 'react'

import { appToast } from '@/utils/toast'
import { setSession } from '@/utils/tools/session'
import { OtpContext } from '@/providers/otp.provider'
import { Button } from '@/components/molecules/button'
import { extractAxiosError } from '@/utils/errorHandler'
import { verifyOtpService } from '@/apis/services/auth.service'
import { OTPInput } from '@/components/molecules/inputs/otp-input'
import {
  appMessage,
  backendMessages,
  validationMessage,
} from '@/utils/messages'

interface IOtpConfirmationFormProps {
  length?: number
}

export const OtpConfirmationForm: React.FC<IOtpConfirmationFormProps> = ({
  length = 6,
}) => {
  const [code, setCode] = useState<string>('')
  const [error, setError] = useState<string>('')
  const { action, mobile } = useContext(OtpContext)
  const { push } = useRouter()

  const verifyOtp = useMutation({
    mutationKey: ['verify-otp'],
    mutationFn: verifyOtpService,
    onSuccess: (data) => {
      setSession(data.access_token)
      appToast('success', appMessage.auth)
      push('/chat')
    },
    onError: extractAxiosError,
  })

  const back = () => push('/' + action)

  const onChange = (code: string) => {
    console.log(code)
    setCode(code)
    setError('')
  }

  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    if (!mobile?.length) {
      return setError(backendMessages.internalServerError)
    }
    if (code.length !== length) {
      return setError(validationMessage.code(length.toString()))
    }
    verifyOtp.mutate({ code, mobile })
  }

  const isLoading = useMemo(() => {
    return verifyOtp.isPending
  }, [verifyOtp.isPending])

  useEffect(() => {
    if (!mobile) return back()
  }, [mobile])

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="pt-10 pb-8 space-y-4">
        <OTPInput onChange={onChange} error={error} length={length} />
        <p className="text-center text-gray-500 text-small">
          کدی دریافت نکردید؟ ارسال مجدد در 3:50 دقیقه.
        </p>
      </div>
      <Button
        type="submit"
        disabled={isLoading}
        className="font-semibold w-full py-3 flex items-center justify-center gap-2"
      >
        <span>ثبت</span>
        {isLoading && <CgSpinner className="w-6 h-6 animate-spin" />}
      </Button>
      <div className="flex flex-nowrap justify-center items-center text-small gap-2">
        <p> شماره متعلق به شما نیست؟</p>
        <button onClick={back}>
          <p className="text-primary-600 hover:underline">
            ویرایش شماره موبایل
          </p>
        </button>
      </div>
    </form>
  )
}
