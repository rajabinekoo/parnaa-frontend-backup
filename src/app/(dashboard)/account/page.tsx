import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { UserAccountForm } from '@/components/organisms/forms/user-account-form'

const title = `${appConfig.EnName} User Account | ${appConfig.FaName} حساب کاربری `
export const metadata: Metadata = {
  title,
  description: appConfig.Description,
  applicationName: title,
  keywords: [appConfig.EnName, appConfig.FaName, appConfig.Description],
  openGraph: {
    title,
    description: appConfig.Description,
    url: appConfig.Url,
    siteName: title,
    locale: 'fa_IR',
    type: 'website',
  },
}

const UserAccountPage: React.FC = () => {
  return (
    <main className="w-full overflow-x-hidden pt-14">
      <section className="mx-auto container w-full max-w-[700px] h-[calc(100vh-72px)] py-16 pb-10 px-3 md:px-2">
        <UserAccountForm />
        <div className="w-full h-[80px]"></div>
      </section>
    </main>
  )
}

export default UserAccountPage
