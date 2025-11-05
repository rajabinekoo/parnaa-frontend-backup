import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { CheckAuthProvider } from '@/providers/check-auth.provider'
import { RegistrationForm } from '@/components/organisms/forms/registration-form'

const title = `${appConfig.EnName} Registration | ${appConfig.FaName} ثبت نام `
const description = `${appConfig.Description} Registration | ${appConfig.Description} ثبت نام `
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    appConfig.EnName,
    appConfig.FaName,
    appConfig.Description,
    'Register',
    'ثبت نام',
  ],
  openGraph: {
    title,
    description,
    url: appConfig.Url + '/registration',
    locale: 'fa_IR',
    type: 'website',
  },
}

const RegistrationPage: React.FC = () => {
  return (
    <CheckAuthProvider>
      <h2 className="font-bold text-xl text-center">به پرنا خوش آمدید</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3 font-medium">
        بدنت را بشناس، سلامتت را در دست بگیر
      </p>
      <RegistrationForm />
    </CheckAuthProvider>
  )
}

export default RegistrationPage
