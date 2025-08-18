'use client'

import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { Input } from '@/components/molecules/input'
import { Checkbox } from '@/components/molecules/checkbox'
import { Button } from '@/components/molecules/button'
import {
  registrationSchema,
  registrationSchemaType,
} from '@/utils/validations/auth.validation'

export const RegistrationForm: React.FC = () => {
  const form = useForm({
    resolver: zodResolver(registrationSchema),
    criteriaMode: 'all',
    mode: 'all',
  })

  const submit = (data: registrationSchemaType) => {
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
      <Input
        type="password"
        label="رمز عبور"
        placeholder="رمز عبور خود را وارد کنید"
        {...form.register('password')}
        error={form.formState.errors.password?.message}
      />
      <Input
        type="password"
        label="تکرار رمز عبور"
        placeholder="رمز عبور خود را مجدد وارد کنید"
        {...form.register('rpassword')}
        error={form.formState.errors.rpassword?.message}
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
                من با شرایط استفاده و سیاست حفظ حریم خصوصی موافقم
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
        <Button type="submit" className="font-semibold w-full py-3">
          ثبت نام
        </Button>
        <div className="flex flex-nowrap justify-center items-center text-small gap-2">
          <p>حساب کاربری دارید؟ </p>
          <Link href="/login">
            <p className="text-primary-600">وارد شوید</p>
          </Link>
        </div>
      </div>
    </form>
  )
}
