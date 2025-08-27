'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@/components/molecules/button'
import { MobileInput } from '@/components/molecules/inputs/mobile-input'
import {
  loginSchema,
  loginSchemaType,
} from '@/utils/validations/auth.validation'

export const LoginForm: React.FC = () => {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    criteriaMode: 'all',
    mode: 'all',
  })

  const submit = (data: loginSchemaType) => {
    console.log(data)
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} className="mt-10 space-y-6">
      <MobileInput
        label="شماره موبایل"
        {...form.register('phoneNumber')}
        error={form.formState.errors.phoneNumber?.message}
      />
      <div className="space-y-3">
        <Button type="submit" className="font-semibold w-full py-3">
          ارسال کد یکبار مصرف
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p>حساب کاربری ندارید؟ </p>
          <Link href="/registration">
            <p className="text-primary-600 hover:underline">ثبت نام کنید</p>
          </Link>
        </div>
      </div>
    </form>
  )
}
