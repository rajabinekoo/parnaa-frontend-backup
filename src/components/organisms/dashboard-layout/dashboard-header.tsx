'use client'

import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { usePathname } from 'next/navigation'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Dispatch, SetStateAction, useState } from 'react'

import { AppLogo } from '@/components/atoms/app-logo'
import { dashboardPagesName } from '@/utils/tools/nav'
import { Button } from '@/components/molecules/button'
import { DashboardNavItems } from '@/utils/constants/dashboard-nav-items'

const itemsClassName = twMerge(
  'flex flex-col items-center gap-2 rounded-lg px-3 pb-2 pt-3 text-base/7',
  'font-semibold text-gray-900 hover:bg-gray-50 text-nowrap text-small'
)

interface ISidebarProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>
}

const MobileSidebar: React.FC<ISidebarProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  return (
    <Dialog
      open={mobileMenuOpen}
      onClose={setMobileMenuOpen}
      className="lg:hidden"
    >
      <div className="fixed inset-0 z-10 bg-gray-700/50" />
      <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-[200px] sm:ring-1 sm:ring-gray-900/10">
        <div className="flex items-center gap-x-6">
          <Link href="/" className="-m-1.5 p-1.5 ml-auto">
            <AppLogo className="w-[36px] h-[36px]" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="-m-2.5 rounded-md p-2.5 text-gray-700 cursor-pointer"
          >
            <span className="sr-only">Close menu</span>
            <HiXMark aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="mt-6 flow-root h-[calc(100vh-110px)]">
          <div className="-my-6 divide-y divide-gray-500/10 h-full">
            <div className="space-y-2 py-6">
              {DashboardNavItems.map((item) => {
                return item.element === 'a' ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className={itemsClassName}
                  >
                    <item.Icon className="w-6 h-6"></item.Icon>
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={itemsClassName}
                  >
                    <item.Icon className="w-6 h-6"></item.Icon>
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
          <Link href="/registration" className="block mt-auto max-w-xs mx-auto">
            <Button className="w-full">ثبت نام</Button>
          </Link>
        </div>
      </DialogPanel>
    </Dialog>
  )
}

export const DashboardHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header>
      <nav
        aria-label="Global"
        className={twMerge(
          'w-full flex items-center justify-between gap-x-6 px-6 lg:px-8 h-[72px]',
          'border-b-1 border-primary-200'
        )}
      >
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 cursor-pointer"
          >
            <span className="sr-only">Open main menu</span>
            <HiBars3 aria-hidden="true" className="size-6" />
          </button>
        </div>
        <p className="text-center w-full text-lg font-bold">
          {dashboardPagesName[pathname] || ''}
        </p>
      </nav>
      <MobileSidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
    </header>
  )
}
