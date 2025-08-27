import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { OtpConfirmationForm } from '@/components/organisms/forms/opt-confirm'

const title = `${appConfig.EnName} Confirmation | ${appConfig.FaName} رمز یکبار مصرف `
export const metadata: Metadata = {
  title,
}

const OptConfirmationPage: React.FC = () => {
  return (
    <>
      <h2 className="font-bold text-xl text-center">رمز یکبار مصرف</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3">
        کد 6 رقمی ارسال شده به شماره 6789...0912 را وارد کنید.
      </p>
      <OtpConfirmationForm />
    </>
  )
}

export default OptConfirmationPage
