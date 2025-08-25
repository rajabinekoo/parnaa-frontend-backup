import Image from 'next/image'
import type { Metadata } from 'next'

import { appConfig } from '@/utils/configs'
import { UserInfoProvider } from '@/providers/user-info.provider'
import { UserInfoStepper } from '@/components/molecules/user-info/user-info-stepper'
import { UserPersonalInfoForm } from '@/components/molecules/user-info/user-personal-info'
import { UserPhysicalInfoForm } from '@/components/molecules/user-info/user-physical.info'
import { UserUploadMedicalTest } from '@/components/molecules/user-info/user-upload-medical-test'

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
      <UserInfoProvider stepIndex={stepIndex}>
        <section className="px-3 md:px-8">
          <UserInfoStepper />
        </section>
        <section className="flex items-center justify-between w-full mt-6 gap-20 px-3 sm:px-8">
          <>
            {stepIndex === 1 && <UserPersonalInfoForm />}
            {stepIndex === 2 && <UserPhysicalInfoForm />}
            {stepIndex === 3 && <UserUploadMedicalTest />}
          </>
          <aside className="relative hidden md:block md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
            <Image
              fill
              alt="doc"
              src="/doc.png"
              className="object-cover w-full"
            />
          </aside>
        </section>
      </UserInfoProvider>
    </main>
  )
}

export default UserInfoPage
