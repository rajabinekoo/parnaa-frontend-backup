'use client'

import { useContext, useEffect, useMemo } from 'react'

import moment from 'moment'
import { useForm } from 'react-hook-form'
import { CgSpinner } from 'react-icons/cg'
import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { HiOutlineChevronDown, HiOutlineChevronUp } from 'react-icons/hi'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useAppSelector } from '@/hooks/redux.hook'
import { useDictionary } from '@/hooks/use-dictionary'
import { useErrorHandler } from '@/utils/errorHandler'
import { Button } from '@/components/molecules/button'
import { Input } from '@/components/molecules/inputs/input'
import { updateProfileService } from '@/apis/services/auth.service'
import { DateInput } from '@/components/molecules/inputs/date-input'
import { UserInfoProviderContext } from '@/providers/user-info.provider'
import { SelectInput } from '@/components/molecules/inputs/select-input'
import { NumericInput } from '@/components/molecules/inputs/numerix-input'
import {
  userGuideSettings,
  userGuideSettingsType,
} from '@/utils/validations/user-guide.validation'

// const ChangeAccountForm: React.FC = () => {
//   const { locale } = useDictionary()
//   const form = useForm({
//     resolver: zodResolver(changeAccountSchema(locale)),
//     criteriaMode: 'all',
//     mode: 'all',
//   })

//   const submit = (data: changeAccountSchemaType) => {
//     console.log(data)
//   }

//   return (
//     <form onSubmit={form.handleSubmit(submit)} className="pt-6 space-y-6">
//       <PhoneInput
//         label="شماره موبایل فعلی"
//         {...form.register('currentPhoneNumber')}
//         error={form.formState.errors.currentPhoneNumber?.message}
//       />
//       <PhoneInput
//         label="شماره موبایل جدید"
//         {...form.register('newPhoneNumber')}
//         error={form.formState.errors.newPhoneNumber?.message}
//       />
//       <Button
//         type="submit"
//         disabled={false}
//         className="font-semibold w-full py-2 flex items-center justify-center gap-2"
//       >
//         <span>تایید</span>
//         {false && <CgSpinner className="w-6 h-6 animate-spin" />}
//       </Button>
//     </form>
//   )
// }

const ChangeUserInfoForm: React.FC = () => {
  const { info, isLoading, error } = useAppSelector((state) => state.userInfo)
  const { refetchUserInfo } = useContext(UserInfoProviderContext)
  const { extractAxiosError } = useErrorHandler()
  const { locale, dictionary, direction } = useDictionary()

  const form = useForm({
    resolver: zodResolver(userGuideSettings(locale)),
    criteriaMode: 'all',
    mode: 'all',
  })

  const updateProfile = useMutation({
    mutationKey: ['update-profile'],
    mutationFn: updateProfileService,
    onSuccess: async () => {
      appToast('success', appMessage[locale].profileUpdate)
      await refetchUserInfo()
    },
    onError: extractAxiosError,
  })

  const submit = (data: userGuideSettingsType) => {
    const birthDate = moment(data.birthday).format('YYYY-MM-DD')
    updateProfile.mutate({
      params: {
        birthDate,
        weight: Number(data.weight),
        height: Number(data.height),
        gender: data.gender as gender,
        name: data.firstName,
        lastname: data.lastName,
      },
      lang: locale,
    })
  }

  const disabled = useMemo(() => {
    return isLoading || !!error || updateProfile.isPending
  }, [isLoading, error, updateProfile.isPending])

  useEffect(() => {
    if (!isLoading && !!info) {
      const state: Partial<userGuideSettingsType> = {}
      if (!!info.name) state.firstName = info.name
      if (!!info.lastname) state.lastName = info.lastname
      if (!!info.gender) state.gender = info.gender
      if (!!info.height) state.height = info.height?.toString?.() || ''
      if (!!info.weight) state.weight = info.weight?.toString?.() || ''
      if (!!info.birthDate && !info.birthDate?.includes?.('1970'))
        state.birthday = moment(info.birthDate).unix() * 1000
      form.reset(state)
    }
  }, [isLoading, info])

  return (
    <form onSubmit={form.handleSubmit(submit)} className="pt-6 space-y-5">
      <Input
        {...form.register('firstName')}
        label={dictionary.inputs.firstname}
        placeholder={dictionary.placeholders.firstname}
        error={form.formState.errors.firstName?.message}
      />
      <Input
        {...form.register('lastName')}
        label={dictionary.inputs.lastname}
        placeholder={dictionary.placeholders.lastname}
        error={form.formState.errors.lastName?.message}
      />
      <DateInput
        name="birthday"
        locale={locale}
        control={form.control}
        label={dictionary.inputs.birthdate}
        placeholder={dictionary.placeholders.birthdate}
      />
      <SelectInput
        label={dictionary.inputs.gender}
        items={[
          { value: '', label: dictionary.placeholders.gender },
          { value: 'male', label: dictionary.inputs.genders.male },
          { value: 'female', label: dictionary.inputs.genders.female },
        ]}
        {...form.register('gender')}
        error={form.formState.errors.gender?.message}
      />
      <NumericInput
        dir={direction}
        label={dictionary.inputs.height}
        {...form.register('height')}
        error={form.formState.errors.height?.message}
        icon={<p className="text-gray-500">cm</p>}
      />
      <NumericInput
        dir={direction}
        label={dictionary.inputs.weight}
        {...form.register('weight')}
        error={form.formState.errors.weight?.message}
        icon={<p className="text-gray-500">kg</p>}
      />
      <div className="pt-2">
        <Button
          type="submit"
          disabled={disabled}
          className="font-semibold w-full py-2 flex items-center justify-center gap-2"
        >
          <span>{dictionary.account.btn}</span>
          {false && <CgSpinner className="w-6 h-6 animate-spin" />}
        </Button>
      </div>
    </form>
  )
}

const cardsClassName =
  'border-2 border-gray-200 rounded-lg sm:px-8 sm:py-6 px-5 py-3'
const disclosureBtnClassNames =
  'text-lg font-semibold w-full py-2 cursor-pointer rounded-xl'

export const UserAccountForm: React.FC = () => {
  const { dictionary } = useDictionary()

  return (
    <section className="space-y-6">
      <div className={cardsClassName}>
        <Disclosure defaultOpen={true}>
          {({ open }) => (
            <div key={1}>
              <DisclosureButton className={disclosureBtnClassNames}>
                <div className="flex items-center justify-between w-full">
                  <span>{dictionary.account.title}</span>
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
      {/* <div className={cardsClassName}>
        <Disclosure defaultOpen={false}>
          {({ open }) => (
            <div key={2}>
              <DisclosureButton className={disclosureBtnClassNames}>
                <div className="flex items-center justify-between w-full">
                  <span>تغییر شماره موبایل</span>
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
      </div> */}
    </section>
  )
}
