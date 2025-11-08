import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { getDictionary } from '@/get-dictionary'
import { LoginForm } from '@/components/organisms/forms/login-form'
import { CheckAuthProvider } from '@/providers/check-auth.provider'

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

const LoginPage: React.FC<IPageProps<ILangParam>> = async ({ params }) => {
  const { lang } = await params
  const dictionary = await getDictionary(lang)

  return (
    <CheckAuthProvider>
      <h2 className="font-bold text-xl text-center">
        {dictionary.auth.login.title}
      </h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3">
        {dictionary.auth.login.description}
      </p>
      <LoginForm />
    </CheckAuthProvider>
  )
}

export default LoginPage
