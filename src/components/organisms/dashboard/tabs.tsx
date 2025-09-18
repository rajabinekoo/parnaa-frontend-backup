'use client'

import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { usePathname } from 'next/navigation'
import { dashboardTabItems } from '@/utils/constants/dashboard-tabs'

export const DashboardTabs: React.FC = () => {
  const pathname = usePathname()

  return (
    <section>
      <div
        className={twMerge(
          'flex items-center gap-x-2 text-nowrap whitespace-nowrap text-center',
          'overflow-x-auto scrollbar-hide'
        )}
      >
        {dashboardTabItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={twMerge(
                'relative px-4 py-3 font-semibold cursor-pointer hover:bg-gray-200 transition-colors',
                isActive ? 'text-primary-600' : 'text-gray-600'
              )}
            >
              {item.name}
              {isActive && (
                <span className="absolute bottom-0 left-0 w-full border-b-2 border-primary-500" />
              )}
            </Link>
          )
        })}
      </div>
      <div className="border-t border-gray-200 mt-0" />
    </section>
  )
}
