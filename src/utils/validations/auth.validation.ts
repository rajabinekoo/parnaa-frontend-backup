import z from 'zod'

const iranianMobileRegex = /^9\d{9}$/g
const termsOfUseMsg = 'لطفاً قبل از ادامه، شرایط استفاده را بپذیرید'
const mobileNumberMsg = 'لطفاً یک شماره موبایل معتبر وارد کنید'
const firstNameMsg = 'نام باید حداقل ۳ کاراکتر باشد'
const lastNameMsg = 'نام خانوادگی باید حداقل ۳ کاراکتر باشد'

export const registrationSchema = z.object({
  firstName: z.string().trim().min(3, firstNameMsg),
  lastName: z.string().trim().min(3, lastNameMsg),
  phoneNumber: z.string().trim().regex(iranianMobileRegex, mobileNumberMsg),
  acceptTerms: z
    .boolean(termsOfUseMsg)
    .refine((v) => v === true, termsOfUseMsg),
})

export type registrationSchemaType = z.infer<typeof registrationSchema>

export const loginSchema = z.object({
  phoneNumber: z.string().trim().regex(iranianMobileRegex, mobileNumberMsg),
})

export type loginSchemaType = z.infer<typeof loginSchema>

export const changeAccountSchema = z.object({
  currentPhoneNumber: z.string().trim().regex(iranianMobileRegex, mobileNumberMsg),
  newPhoneNumber: z.string().trim().regex(iranianMobileRegex, mobileNumberMsg),
})

export type changeAccountSchemaType = z.infer<typeof changeAccountSchema>