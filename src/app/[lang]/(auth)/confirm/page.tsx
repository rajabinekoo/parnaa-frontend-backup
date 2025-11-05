import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { OtpConfirmationForm } from '@/components/organisms/forms/opt-confirm'

const title = `${appConfig.EnName} Confirmation | ${appConfig.FaName} رمز یکبار مصرف `
export const metadata: Metadata = {
  title,
}

const OptConfirmationPage: React.FC = () => {
  return <OtpConfirmationForm />
}

export default OptConfirmationPage
