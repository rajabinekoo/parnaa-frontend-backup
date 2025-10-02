import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { CommingSoon } from '@/components/molecules/overlays/comming-soon'
import { AnalyticsHistory } from '@/components/organisms/dashboard/analytics-history'

const title = `${appConfig.EnName} Dashboard | ${appConfig.FaName} داشبرد (پنل کاربری) `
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
    <section className="mt-10">
      <CommingSoon>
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
      </CommingSoon>
    </section>
  )
}

export default DashboardPage
