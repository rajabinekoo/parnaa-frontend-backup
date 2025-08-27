'use client'

import { HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

import { Button } from '@/components/molecules/button'
import { OTPInput } from '@/components/molecules/inputs/otp-input'
import { PhoneInput } from '@/components/molecules/inputs/phone-input'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  registrationSchema,
  registrationSchemaType,
} from '@/utils/validations/auth.validation'
import { Input } from '@/components/molecules/inputs/input'
import { SelectInput } from '@/components/molecules/inputs/select-input'
import {
  userInfoSetting,
  userInfoSettingType,
} from '@/utils/validations/user-info.validation'

const ChangeAccountForm: React.FC = () => {
  return (
    <form className="pt-6">
      <PhoneInput />
      <div className="pt-10 pb-8 space-y-4">
        <OTPInput length={6} />
        <p className="text-center text-gray-500 text-small">
          کدی دریافت نکردید؟ ارسال مجدد در 3:50 دقیقه.
        </p>
      </div>
      <Button className="w-full" type="submit">
        ارسال کد یک بار مصرف
      </Button>
    </form>
  )
}

const ChangeUserInfoForm: React.FC = () => {
  const form = useForm({
    resolver: zodResolver(userInfoSetting),
    criteriaMode: 'all',
    mode: 'all',
  })

  const submit = (data: userInfoSettingType) => {
    console.log(data)
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} className="pt-6 space-y-5">
      <Input
        label="نام"
        placeholder="نام خود را وارد کنید"
        {...form.register('firstName')}
        error={form.formState.errors.firstName?.message}
      />
      <Input
        label="نام خانوادگی"
        placeholder="نام خانوادگی خود را وارد کنید"
        {...form.register('lastName')}
        error={form.formState.errors.lastName?.message}
      />
      <SelectInput
        label="جنسیت"
        items={[
          { value: '', label: 'انتخاب جنسیت' },
          { value: 'male', label: 'مرد' },
          { value: 'female', label: 'زن' },
        ]}
        {...form.register('gender')}
        error={form.formState.errors.gender?.message}
      />
      <Input
        label="قد"
        dir="ltr"
        {...form.register('height')}
        error={form.formState.errors.height?.message}
        icon={<p className="text-gray-500">cm</p>}
      />
      <Input
        label="وزن"
        dir="ltr"
        {...form.register('weight')}
        error={form.formState.errors.weight?.message}
        icon={<p className="text-gray-500">kg</p>}
      />
      <Button className="w-full mt-1" type="submit">
        ثبت تغییرات
      </Button>
    </form>
  )
}

const disclosureBtn =
  'text-lg font-semibold w-full py-2 hover:bg-gray-100 px-1 sm:px-3 cursor-pointer rounded-xl'

export const UserAccountForm: React.FC = () => {
  return (
    <section className="bg-gray-50 shadow-form-account-wrapper border border-gray-200 rounded-lg sm:px-8 sm:py-6 px-5 py-3 space-y-4">
      <div>
        <Disclosure defaultOpen={true}>
          {({ open }) => (
            <div key={1}>
              <DisclosureButton className={disclosureBtn}>
                <div className="flex items-center justify-between w-full">
                  <span>پروفایل سلامتی شما</span>
                  {open ? (
                    <HiOutlineChevronUp className="w-6 h-6" />
                  ) : (
                    <HiOutlineChevronDown className="w-6 h-6" />
                  )}
                </div>
              </DisclosureButton>
              <DisclosurePanel>
                <ChangeUserInfoForm />
              </DisclosurePanel>
            </div>
          )}
        </Disclosure>
      </div>
      <div>
        <Disclosure defaultOpen={false}>
          {({ open }) => (
            <div key={2}>
              <DisclosureButton className={disclosureBtn}>
                <div className="flex items-center justify-between w-full">
                  <span>انتقال حساب کاربری</span>
                  {open ? (
                    <HiOutlineChevronUp className="w-6 h-6" />
                  ) : (
                    <HiOutlineChevronDown className="w-6 h-6" />
                  )}
                </div>
              </DisclosureButton>
              <DisclosurePanel>
                <ChangeAccountForm />
              </DisclosurePanel>
            </div>
          )}
        </Disclosure>
      </div>
    </section>
  )
}
