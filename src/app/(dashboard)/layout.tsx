import { AuthGuard } from '@/providers/auth-guard.provider'
import { DashboardHeader } from '@/components/organisms/dashboard-layout/dashboard-header'

export default function DashboardLayout({ children }: Readonly<IChildren>) {
  return (
    <AuthGuard restrict={true}>
      <DashboardHeader />
      {children}
    </AuthGuard>
  )
}
