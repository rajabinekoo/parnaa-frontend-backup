'use client'

import { useContext, useEffect, useMemo } from 'react'

import Link from 'next/link'
import { CgSpinner } from 'react-icons/cg'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { OtpContext } from '@/providers/otp.provider'
import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { Input } from '@/components/molecules/inputs/input'
import { Checkbox } from '@/components/molecules/inputs/checkbox'
import { PhoneInput } from '@/components/molecules/inputs/phone-input'
import { signupService, requestOtpService } from '@/apis/services/auth.service'
import {
  registrationSchema,
  registrationSchemaType,
} from '@/utils/validations/auth.validation'

export const RegistrationForm: React.FC = () => {
  const { mobile, setMobile, setAction } = useContext(OtpContext)
  const { push } = useRouter()
  const { locale, dictionary } = useDictionary()
  const { extractAxiosError } = useErrorHandler()

  const form = useForm({
    resolver: zodResolver(registrationSchema(locale)),
    criteriaMode: 'all',
    mode: 'all',
  })

  const requestOtp = useMutation({
    mutationKey: ['request-otp-registration'],
    mutationFn: requestOtpService,
    onSuccess: () => {
      appToast('success', appMessage[locale].sentOtp)
      push('/confirm')
    },
    onError: extractAxiosError,
  })

  const signup = useMutation({
    mutationKey: ['signup'],
    mutationFn: signupService,
    onSuccess: () => requestOtp.mutate({ params: { mobile }, lang: locale }),
    onError: extractAxiosError,
  })

  const submit = (data: registrationSchemaType) => {
    setMobile(data.phoneNumber)
    signup.mutate({
      lang: locale,
      params: {
        name: data.firstName,
        lastname: data.lastName,
        mobile: data.phoneNumber,
        role: 'patient',
        password: 'a',
      },
    })
  }

  const isLoading = useMemo(() => {
    return signup.isPending || requestOtp.isPending
  }, [signup.isPending, requestOtp.isPending])

  useEffect(() => {
    setAction('registration')
  }, [])

  return (
    <form onSubmit={form.handleSubmit(submit)} className="mt-10 space-y-6">
      <Input
        label={dictionary.inputs.firstname}
        placeholder={dictionary.placeholders.firstname}
        {...form.register('firstName')}
        error={form.formState.errors.firstName?.message}
      />
      <Input
        label={dictionary.inputs.lastname}
        placeholder={dictionary.placeholders.lastname}
        {...form.register('lastName')}
        error={form.formState.errors.lastName?.message}
      />
      <PhoneInput
        label={dictionary.inputs.phone}
        {...form.register('phoneNumber')}
        error={form.formState.errors.phoneNumber?.message}
      />
      <Controller
        name="acceptTerms"
        control={form.control}
        render={({ field, fieldState }) => (
          <div>
            <div className="flex flex-nowrap gap-3 items-center justify-start">
              <Checkbox
                id="acceptTerms"
                checked={field.value || false}
                onChange={(e) => field.onChange(e.target.checked)}
                wrapperClassName="mb-1"
                svgClassName="pr-1 w-[17px] h-[17px]"
                inputClassName="w-[20px] h-[20px] flex justify-center items-center"
              />
              <label
                htmlFor="acceptTerms"
                className="text-gray-500 text-xs md:text-small"
              >
                {dictionary.auth.signup.acceptTermsOfUser}
              </label>
            </div>
            {fieldState.error?.message && (
              <p className="text-red-500 text-sm font-medium pt-1 mt-1">
                {fieldState.error?.message}
              </p>
            )}
          </div>
        )}
      />
      <div className="space-y-3">
        <Button
          type="submit"
          disabled={isLoading}
          className="font-semibold w-full py-3 flex items-center justify-center gap-2"
        >
          <span>{dictionary.auth.signup.btnLabel}</span>
          {isLoading && <CgSpinner className="w-6 h-6 animate-spin" />}
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p>{dictionary.auth.haveAcccount}</p>
          <Link href="/login">
            <p className="text-primary-600 hover:underline">
              {dictionary.auth.signup.login}
            </p>
          </Link>
        </div>
      </div>
    </form>
  )
}
