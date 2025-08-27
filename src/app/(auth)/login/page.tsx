import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { LoginForm } from '@/components/organisms/forms/login-form'

const title = `${appConfig.EnName} Login | ${appConfig.FaName} ورود `
const description = `${appConfig.Description} Login | ${appConfig.Description} ورود `
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    appConfig.EnName,
    appConfig.FaName,
    appConfig.Description,
    'Login',
    'ورود',
  ],
  openGraph: {
    title,
    description,
    url: appConfig.Url + '/login',
    locale: 'fa_IR',
    type: 'website',
  },
}

const LoginPage: React.FC = () => {
  return (
    <>
      <h2 className="font-bold text-xl text-center">خوش برگشتی!</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3">
        برای ورود به ساخت حساب کاربری، شماره موبایل خود را وارد کنید.
      </p>
      <LoginForm />
    </>
  )
}

export default LoginPage
