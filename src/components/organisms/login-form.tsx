'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Input } from '@/components/molecules/input'
import { Button } from '@/components/molecules/button'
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
      <Input
        label="ایمیل"
        placeholder="ایمیل خود را وارد کنید"
        {...form.register('email')}
        error={form.formState.errors.email?.message}
      />
      <div className="space-y-1.5">
        <Input
          type="password"
          label="رمز عبور"
          placeholder="رمز عبور خود را وارد کنید"
          {...form.register('password')}
          error={form.formState.errors.password?.message}
        />
        <p className="text-primary-600 text-small">
          رمز عبور خود را فراموش کرده اید؟
        </p>
      </div>
      <div className="space-y-3">
        <Button type="submit" className="font-semibold w-full py-3">
          ورود
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p>حساب کاربری ندارید؟ </p>
          <Link href="/registration">
            <p className="text-primary-600">ثبت نام کنید</p>
          </Link>
        </div>
      </div>
    </form>
  )
}
