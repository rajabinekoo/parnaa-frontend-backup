import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

import { AppLogo } from '@/components/atoms/app-logo'
import { Button } from '@/components/molecules/button'
import { DashboardNavItems } from '@/utils/constants/dashboard-nav-items'

const itemsClassName = twMerge(
  'flex flex-col items-center gap-2 rounded-lg px-3 pb-2 pt-3 text-base/7',
  'font-semibold text-gray-900 hover:bg-gray-50 text-nowrap text-small'
)

export const DashboardSidebar: React.FC = () => {
  return (
    <aside className="hidden lg:block w-[130px] h-screen fixed flex flex-col right-0 top-0 bg-primary-100">
      <section className="flex items-center justify-center mx-auto border-b-1 border-primary-200">
        <Link href="/">
          <AppLogo className="w-[60px] h-[71px]" />
        </Link>
      </section>
      <section className="flex flex-col items-center justify-between h-[calc(100vh-80px)] space-y-3 p-3">
        <div>
          {DashboardNavItems.map((item) => {
            return item.element === 'a' ? (
              <a key={item.name} href={item.href} className={itemsClassName}>
                <item.Icon className="w-6 h-6"></item.Icon>
                <span>{item.name}</span>
              </a>
            ) : (
              <Link key={item.name} href={item.href} className={itemsClassName}>
                <item.Icon className="w-6 h-6"></item.Icon>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
        <Link href="/registration">
          <Button className="w-full">ثبت نام</Button>
        </Link>
      </section>
    </aside>
  )
}
