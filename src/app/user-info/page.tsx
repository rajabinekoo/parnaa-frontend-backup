import Image from 'next/image'
import { UserInfoForm } from '@/components/organisms/user-info-form'
import { UserInfoProgress } from '@/components/molecules/user-info-progress'
import { appConfig } from '@/utils/configs'
import type { Metadata } from 'next'

const title = `${appConfig.EnName} User Info | ${appConfig.FaName} اطلاعات کاربر `
const description = `${appConfig.Description} User Info | ${appConfig.Description} اطلاعات کاربر `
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

const UserInfoPage: React.FC<IPageProps<unknown, { step: string }>> = async ({
  searchParams,
}) => {
  const stepIndex = Number((await searchParams).step || 1)
  return (
    <main className="container max-w-[1000px] mx-auto gap-x-20 mt-16">
      <UserInfoProgress stepIndex={stepIndex} />
      <section className="flex items-center justify-between w-full mt-6 gap-20">
        <UserInfoForm />
        <aside className="relative w-full max-w-[400px] h-[600px]">
          <Image
            fill
            alt="doc"
            sizes="100%"
            src="/doc.png"
            className="object-cover w-full"
          />
        </aside>
      </section>
    </main>
  )
}

export default UserInfoPage
