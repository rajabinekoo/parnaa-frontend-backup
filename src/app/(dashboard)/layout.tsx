import { DashboardHeader } from '@/components/organisms/dashboard-layout/dashboard-header'
import { DashboardSidebar } from '@/components/organisms/dashboard-layout/dashboard-sidebar'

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
