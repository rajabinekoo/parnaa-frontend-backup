import type { Metadata } from 'next'

import { appConfig } from '@/utils/configs'
import { HealthStatusProvider } from '@/providers/health-status.provider'
import { DashboardGreeting } from '@/components/atoms/dashboard-greeting'
import { PanelStatistics } from '@/components/organisms/panel/statistics'
import { DocumentsList } from '@/components/organisms/documents/documents-list'
import { Suspense } from 'react'

const title = `${appConfig.EnName} Documents Management | ${appConfig.FaName} مدیریت اسناد و مدارک پزشکی (پنل کاربری) `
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

const DocumentsManagementPage: React.FC = () => {
  return (
    <main className="container mx-auto my-10 max-w-[1100px] px-3 pt-14">
      <HealthStatusProvider>
        <DashboardGreeting />
        <div className="mt-7">
          <PanelStatistics />
        </div>
        <div className="mt-10 space-y-5">
          <Suspense>
            <DocumentsList />
          </Suspense>
        </div>
      </HealthStatusProvider>
    </main>
  )
}

export default DocumentsManagementPage
