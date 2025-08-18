import z from 'zod'

const passwdRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/g

const invalidEmailMsg = 'لطفاً یک ایمیل معتبر وارد کنید'
const termsOfUseMsg = 'لطفاً قبل از ادامه، شرایط استفاده را بپذیرید'
const restrictPasswordMsg =
  'رمز عبور باید حداقل ۸ کاراکتر باشد و شامل: یک حرف بزرگ، یک حرف کوچک، یک عدد و یک کاراکتر ویژه باشد'
const repeatPasswordMsg =
  'لطفاً رمز عبور را دوباره وارد کنید (حداقل ۸ کاراکتر و مطابق با رمز انتخابی)'
const passwordMsg = 'رمز عبور باید حداقل ۸ کاراکتر باشد'

export const registrationSchema = z
  .object({
    email: z.email(invalidEmailMsg),
    acceptTerms: z
      .boolean(termsOfUseMsg)
      .refine((v) => v === true, termsOfUseMsg),
    password: z.string().regex(passwdRegex, restrictPasswordMsg),
    rpassword: z.string().min(8, repeatPasswordMsg),
  })
  .superRefine(({ password, rpassword }, ctx) => {
    if (password !== rpassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: repeatPasswordMsg,
        path: ['rpassword'],
      })
    }
  })

export type registrationSchemaType = z.infer<typeof registrationSchema>

export const loginSchema = z.object({
  email: z.email(invalidEmailMsg),
  password: z.string().min(8, passwordMsg),
})

export type loginSchemaType = z.infer<typeof loginSchema>
