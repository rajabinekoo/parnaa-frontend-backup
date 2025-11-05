import { AuthGuard } from '@/providers/auth-guard.provider'

export default function DashboardLayout({ children }: Readonly<IChildren>) {
  return <AuthGuard restrict={true}>{children}</AuthGuard>
}
