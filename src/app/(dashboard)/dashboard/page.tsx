import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { DashboardGreeting } from '@/components/atoms/dashboard-greeting'
import { AnalyticsHistory } from '@/components/organisms/dashboard/analytics-history'
import { DashboardStatistics } from '@/components/organisms/dashboard/dashboard-statistics'

const title = `${appConfig.EnName} Dashboard | ${appConfig.FaName} داشبرد (میزکار) `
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

const DashboardPage: React.FC = () => {
  return (
    <main className="container mx-auto my-10 max-w-[1100px] px-3 pt-14">
      <DashboardGreeting />
      <div className="mt-7">
        <DashboardStatistics />
      </div>
      <div className="mt-10">
        <AnalyticsHistory
          data={[
            {
              title: 'گزارش آزمایش ۱',
              createdAt: '2025-09-15',
              status: 'نرمال',
            },
            {
              title: 'گزارش آزمایش ۲',
              createdAt: '2025-09-14',
              status: 'نرمال',
            },
          ]}
        />
      </div>
    </main>
  )
}

export default DashboardPage
