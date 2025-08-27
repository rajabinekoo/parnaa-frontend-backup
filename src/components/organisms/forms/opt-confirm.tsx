'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/molecules/button'
import { OTPInput } from '@/components/molecules/inputs/otp-input'

interface IOtpConfirmationFormProps {
  length?: number
}

export const OtpConfirmationForm: React.FC<IOtpConfirmationFormProps> = ({
  length = 6,
}) => {
  const { back } = useRouter()
  return (
    <section className="space-y-3">
      <div className="pt-10 pb-8 space-y-4">
        <OTPInput length={length} />
        <p className="text-center text-gray-500 text-small">
          کدی دریافت نکردید؟ ارسال مجدد در 3:50 دقیقه.
        </p>
      </div>
      <Button type="submit" className="font-semibold w-full py-3">
        ثبت
      </Button>
      <div className="flex flex-nowrap justify-center items-center text-small gap-2">
        <p> شماره متعلق به شما نیست؟</p>
        <button onClick={() => back()}>
          <p className="text-primary-600 hover:underline">
            ویرایش شماره موبایل
          </p>
        </button>
      </div>
    </section>
  )
}
