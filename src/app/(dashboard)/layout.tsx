import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { DashboardHeader } from '@/components/organisms/dashboard-layout/dashboard-header'
import { DashboardSidebar } from '@/components/organisms/dashboard-layout/dashboard-sidebar'

const title = `${appConfig.EnName} Medical Consultation Chat | ${appConfig.FaName} چت مشاوره پزشکی `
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

export default function DashboardLayout({ children }: Readonly<IChildren>) {
  return (
    <main className="w-screen">
      <DashboardSidebar />
      <section className="w-sceen lg:w-[calc(100vw-130px)] mr-auto">
        <DashboardHeader />
        {children}
      </section>
    </main>
  )
}
