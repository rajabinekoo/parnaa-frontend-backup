import z from 'zod'
import moment from 'moment'

const messages = {
  fa: {
    firstNameMsg: 'نام باید حداقل ۳ کاراکتر باشد',
    lastNameMsg: 'نام خانوادگی باید حداقل ۳ کاراکتر باشد',
    birthday: 'تاریخ تولد نامعتبر است',
    validAge: 'سن شما باید حدقل ۱۸ سال باشد',
    gender: 'لطفاً جنسیت خود را انتخاب کنید',
    height: 'لطفاً قد خود را برحسب سانتی متر وارد شود',
    weight: 'لطفاً وزن خود را برحسب کیلوگرم وارد شود',
    minHeight: 'قد باید حداقل 100 سانتی‌متر باشد',
    maxHeight: 'قد نمی‌تواند بیشتر از 250 سانتی‌متر باشد',
    minWeight: 'وزن باید حداقل 20 کیلوگرم باشد',
    maxWeight: 'وزن نمی‌تواند بیشتر از 300 کیلوگرم باشد',
  },
  en: {
    firstNameMsg: 'First name must be at least 3 characters',
    lastNameMsg: 'Last name must be at least 3 characters',
    birthday: 'Invalid date of birth',
    validAge: 'Your age must be at least 18 years old',
    gender: 'Please select your gender',
    height: 'Please enter your height in centimeters',
    weight: 'Please enter your weight in kilograms',
    minHeight: 'Height must be at least 100 cm',
    maxHeight: 'Height cannot be more than 250 cm',
    minWeight: 'Weight must be at least 20 kg',
    maxWeight: 'Weight cannot be more than 300 kg',
  },
}

export const userInfoStep1Schema = (locale: Locale) =>
  z.object({
    birthday: z
      .number(messages[locale].birthday)
      .refine((v) => {
        return moment(v).isValid()
      }, messages[locale].birthday)
      .refine((v) => {
        return moment(v).isBefore(moment().subtract(18, 'years'))
      }, messages[locale].validAge),
    gender: z
      .string(messages[locale].gender)
      .trim()
      .refine((v) => ['male', 'female'].includes(v), messages[locale].gender),
  })

export type userInfoStep1SchemaType = {
  birthday: number
  gender: string
}

export const userInfoStep2Schema = (locale: Locale) =>
  z.object({
    height: z
      .string(messages[locale].height)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h)
      }, messages[locale].height)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h >= 100
      }, messages[locale].minHeight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h <= 250
      }, messages[locale].maxHeight),
    weight: z
      .string(messages[locale].weight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h)
      }, messages[locale].weight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h >= 20
      }, messages[locale].minWeight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h <= 300
      }, messages[locale].maxWeight),
  })

export type userInfoStep2SchemaType = {
  height: string
  weight: string
}

export const userGuideSettings = (locale: Locale) =>
  z.object({
    firstName: z.string().trim().min(3, messages[locale].firstNameMsg),
    lastName: z.string().trim().min(3, messages[locale].lastNameMsg),
    birthday: z
      .number(messages[locale].birthday)
      .refine((v) => {
        return moment(v).isValid()
      }, messages[locale].birthday)
      .refine((v) => {
        return moment(v).isBefore(moment().subtract(18, 'years'))
      }, messages[locale].validAge),
    gender: z
      .string(messages[locale].gender)
      .trim()
      .refine((v) => ['male', 'female'].includes(v), messages[locale].gender),
    height: z
      .string(messages[locale].height)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h)
      }, messages[locale].height)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h >= 100
      }, messages[locale].minHeight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h <= 250
      }, messages[locale].maxHeight),
    weight: z
      .string(messages[locale].weight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h)
      }, messages[locale].weight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h >= 20
      }, messages[locale].minWeight)
      .refine((val) => {
        const h = Number(val?.trim?.())
        return !isNaN(h) && h <= 300
      }, messages[locale].maxWeight),
  })

export type userGuideSettingsType = {
  firstName: string
  lastName: string
  birthday: number
  gender: string
  height: string
  weight: string
}
