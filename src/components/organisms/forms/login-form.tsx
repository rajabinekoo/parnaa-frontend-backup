'use client'

import { useContext, useEffect, useMemo } from 'react'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { CgSpinner } from 'react-icons/cg'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { OtpContext } from '@/providers/otp.provider'
import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { requestOtpService } from '@/apis/services/auth.service'
import { PhoneInput } from '@/components/molecules/inputs/phone-input'
import {
  loginSchema,
  loginSchemaType,
} from '@/utils/validations/auth.validation'

export const LoginForm: React.FC = () => {
  const { setMobile, setAction } = useContext(OtpContext)
  const { push } = useRouter()
  const { locale, dictionary } = useDictionary()
  const { extractAxiosError } = useErrorHandler()

  const form = useForm({
    resolver: zodResolver(loginSchema(locale)),
    criteriaMode: 'all',
    mode: 'all',
  })

  const requestOtp = useMutation({
    mutationKey: ['request-otp-login'],
    mutationFn: requestOtpService,
    onSuccess: () => {
      appToast('success', appMessage[locale].sentOtp)
      push('/confirm')
    },
    onError: extractAxiosError,
  })

  const submit = (data: loginSchemaType) => {
    setMobile(data.phoneNumber)
    requestOtp.mutate({ params: { mobile: data.phoneNumber }, lang: locale })
  }

  const isLoading = useMemo(() => {
    return requestOtp.isPending
  }, [requestOtp.isPending])

  useEffect(() => {
    setAction('login')
  }, [])

  return (
    <form onSubmit={form.handleSubmit(submit)} className="mt-10 space-y-6">
      <PhoneInput
        label={dictionary.inputs.phone}
        {...form.register('phoneNumber')}
        error={form.formState.errors.phoneNumber?.message}
      />
      <div className="space-y-3">
        <Button
          type="submit"
          disabled={isLoading}
          className="font-semibold w-full py-3 flex items-center justify-center gap-2"
        >
          <span>{dictionary.auth.sendOtp}</span>
          {isLoading && <CgSpinner className="w-6 h-6 animate-spin" />}
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p>{dictionary.auth.dontHaveAcccount} </p>
          <Link href="/registration">
            <p className="text-primary-600 hover:underline">
              {dictionary.auth.login.signup}
            </p>
          </Link>
        </div>
      </div>
    </form>
  )
}
