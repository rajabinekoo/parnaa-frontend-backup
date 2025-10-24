// import { DashboardTabs } from '@/components/organisms/dashboard/tabs'
import { DashboardGreeting } from '@/components/atoms/dashboard-greeting'
import { HealthStatusProvider } from '@/providers/health-status.provider'
import { DashboardStatistics } from '@/components/organisms/dashboard/dashboard-statistics'

export default function UserPanelLayout({ children }: Readonly<IChildren>) {
  return (
    <main className="container mx-auto my-10 max-w-[1100px] px-3 pt-14">
      <HealthStatusProvider>
        <DashboardGreeting />
        <div className="mt-7">
          <DashboardStatistics />
        </div>
        {/* <div className="mt-14">
          <DashboardTabs />
        </div> */}
        {children}
      </HealthStatusProvider>
    </main>
  )
}
