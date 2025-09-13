import z from 'zod'
import moment from 'moment'

const firstNameMsg = 'نام باید حداقل ۳ کاراکتر باشد'
const lastNameMsg = 'نام خانوادگی باید حداقل ۳ کاراکتر باشد'
const birthday = 'تاریخ تولد نامعتبر است'
const validAge = 'سن شما باید حدقل ۱۸ سال باشد'
const gender = 'لطفاً جنسیت خود را انتخاب کنید'
const height = 'لطفاً قد خود را برحسب سانتی متر وارد شود'
const weight = 'لطفاً وزن خود را برحسب کیلوگرم وارد شود'
const minHeight = 'قد باید حداقل 100 سانتی‌متر باشد'
const maxHeight = 'قد نمی‌تواند بیشتر از 250 سانتی‌متر باشد'
const minWeight = 'وزن باید حداقل 20 کیلوگرم باشد'
const maxWeight = 'وزن نمی‌تواند بیشتر از 300 کیلوگرم باشد'

export const userInfoStep1Schema = z.object({
  birthday: z
    .number(birthday)
    .refine((v) => {
      return moment(v).isValid()
    }, birthday)
    .refine((v) => {
      return moment(v).isBefore(moment().subtract(18, 'years'))
    }, validAge),
  gender: z
    .string(gender)
    .trim()
    .refine((v) => ['male', 'female'].includes(v), gender),
})

export type userInfoStep1SchemaType = z.infer<typeof userInfoStep1Schema>

export const userInfoStep2Schema = z.object({
  height: z
    .string(height)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h)
    }, height)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h >= 100
    }, minHeight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h <= 250
    }, maxHeight),
  weight: z
    .string(weight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h)
    }, weight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h >= 20
    }, minWeight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h <= 300
    }, maxWeight),
})

export type userInfoStep2SchemaType = z.infer<typeof userInfoStep2Schema>

export const userGuideSettings = z.object({
  firstName: z.string().trim().min(3, firstNameMsg),
  lastName: z.string().trim().min(3, lastNameMsg),
  birthday: z
    .number(birthday)
    .refine((v) => {
      return moment(v).isValid()
    }, birthday)
    .refine((v) => {
      return moment(v).isBefore(moment().subtract(18, 'years'))
    }, validAge),
  gender: z
    .string(gender)
    .trim()
    .refine((v) => ['male', 'female'].includes(v), gender),
  height: z
    .string(height)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h)
    }, height)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h >= 100
    }, minHeight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h <= 250
    }, maxHeight),
  weight: z
    .string(weight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h)
    }, weight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h >= 20
    }, minWeight)
    .refine((val) => {
      const h = Number(val?.trim?.())
      return !isNaN(h) && h <= 300
    }, maxWeight),
})

export type userGuideSettingsType = z.infer<typeof userGuideSettings>
