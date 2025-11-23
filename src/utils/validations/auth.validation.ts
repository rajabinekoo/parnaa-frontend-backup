import z from 'zod'

const iranianMobileRegex = /^9\d{9}$/g
const messages = {
  fa: {
    termsOfUseMsg: 'لطفاً قبل از ادامه، شرایط استفاده را بپذیرید',
    mobileNumberMsg: 'لطفاً یک شماره موبایل معتبر وارد کنید',
    firstNameMsg: 'نام باید حداقل ۳ کاراکتر باشد',
    lastNameMsg: 'نام خانوادگی باید حداقل ۳ کاراکتر باشد',
  },
  en: {
    termsOfUseMsg: 'Please accept the terms of use before continuing',
    mobileNumberMsg: 'Please enter a valid mobile number',
    firstNameMsg: 'First name must be at least 3 characters',
    lastNameMsg: 'Last name must be at least 3 characters',
  },
}

export const registrationSchema = (locale: Locale) =>
  z.object({
    firstName: z.string().trim().min(3, messages[locale].firstNameMsg),
    lastName: z.string().trim().min(3, messages[locale].lastNameMsg),
    phoneNumber: z
      .string()
      .trim()
      .regex(iranianMobileRegex, messages[locale].mobileNumberMsg),
    acceptTerms: z
      .boolean(messages[locale].termsOfUseMsg)
      .refine((v) => v === true, messages[locale].termsOfUseMsg),
  })

export type registrationSchemaType = {
  firstName: string
  lastName: string
  phoneNumber: string
  acceptTerms: boolean
}

export const loginSchema = (locale: Locale) =>
  z.object({
    phoneNumber: z
      .string()
      .trim()
      .regex(iranianMobileRegex, messages[locale].mobileNumberMsg),
  })

export type loginSchemaType = {
  phoneNumber: string
}

export const changeAccountSchema = (locale: Locale) =>
  z.object({
    currentPhoneNumber: z
      .string()
      .trim()
      .regex(iranianMobileRegex, messages[locale].mobileNumberMsg),
    newPhoneNumber: z
      .string()
      .trim()
      .regex(iranianMobileRegex, messages[locale].mobileNumberMsg),
  })

export type changeAccountSchemaType = {
  currentPhoneNumber: string
  newPhoneNumber: string
}
