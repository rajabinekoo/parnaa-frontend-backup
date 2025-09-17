'use client'

import { Dispatch, SetStateAction, useMemo, useState } from 'react'

import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { IoMdLogIn } from 'react-icons/io'
import { usePathname } from 'next/navigation'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { Dialog, DialogPanel } from '@headlessui/react'
import { PiContactlessPaymentBold } from 'react-icons/pi'
import { RiBloggerLine, RiInformation2Line } from 'react-icons/ri'

import { Modal } from '../molecules/modal'
import { bgExtractor } from '@/utils/tools/nav'
import { useAppSelector } from '@/hooks/redux.hook'
import { AppLogo } from '@/components/atoms/app-logo'
import { Button } from '@/components/molecules/button'
import { ModalProvider } from '@/providers/modal.provider'
import { ProfileDropdown } from '../atoms/profile-dropdown'
import { DocumentsSelector } from './documents/documents-selector'
import { useProfileDropdown } from '@/hooks/profile-dropdown.hook'

const navigation: Array<INavigationItem> = [
  {
    name: 'درباره ما',
    href: '#',
    Icon: () => <RiInformation2Line className="w-5 h-5" />,
  },
  {
    name: 'بلاگ',
    href: '#',
    Icon: () => <RiBloggerLine className="w-5 h-5" />,
  },
  {
    name: 'تماس با ما',
    href: '#',
    Icon: () => <PiContactlessPaymentBold className="w-5 h-5" />,
  },
]

interface ISidebarProps {
  loggedIn?: boolean
  mobileMenuOpen: boolean
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>
}

const Sidebar: React.FC<ISidebarProps> = ({
  loggedIn = false,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const { items } = useProfileDropdown()
  return (
    <Dialog
      open={mobileMenuOpen}
      onClose={setMobileMenuOpen}
      className="lg:hidden z-50 fixed left-0 top-0 w-screen h-screen"
    >
      <div className="fixed inset-0 z-10 bg-gray-700/50" />
      <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
        <div className="flex items-center gap-x-6">
          <Link href="/" className="-m-1.5 p-1.5 ml-auto">
            <AppLogo className="w-[45px] h-[45px] sm:w-[56px] sm:h-[56px]" />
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
        <div className="mt-6 flow-root">
          <div className="-my-6 divide-y divide-gray-500/10">
            <div className="space-y-2 py-6">
              {!loggedIn && (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className={twMerge(
                    '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50',
                    'cursor-pointer flex items-center justify-start gap-4'
                  )}
                >
                  <IoMdLogIn className="w-5 h-5" />
                  ثبت نام / ورود
                </Link>
              )}
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={twMerge(
                    '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50',
                    'cursor-pointer flex items-center justify-start gap-4'
                  )}
                >
                  <item.Icon />
                  {item.name}
                </Link>
              ))}
              {(!loggedIn ? [] : items || []).map((item) => (
                <div
                  key={item.label}
                  onClick={() => {
                    setMobileMenuOpen(false)
                    item.onClick()
                  }}
                  className={twMerge(
                    '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50',
                    'cursor-pointer flex items-center justify-start gap-4'
                  )}
                >
                  <item.Icon />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  )
}

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isLoading, info: userInfo } = useAppSelector(
    (state) => state.userInfo
  )

  const bgColor = useMemo(() => {
    return bgExtractor(pathname)
  }, [pathname])

  return (
    <header
      className={twMerge(
        'w-screen fixed left-0 top-0 z-40 bg-gray-50',
        bgColor
      )}
    >
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-6 lg:px-8 h-[72px]"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <AppLogo className="w-[56px] h-[56px]" />
          </Link>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-semibold text-gray-900 hover:underline"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <ModalProvider>
          <div className="hidden flex-1 items-center justify-end gap-x-6 sm:flex">
            {isLoading ? (
              <div className="h-[40px] w-[200px] bg-gray-300 animate-pulse rounded-lg flex justify-center items-center">
                درحال بازیابی حساب
              </div>
            ) : !!userInfo?._id ? (
              <>
                <ProfileDropdown userInfo={userInfo} />
                <Modal title="تجزیه و تحلیل آزمایش">
                  <p className="text-small font-medium text-right mb-3">
                    برای انتخاب فایل‌ها، روی آن‌ها کلیک کنید.
                  </p>
                  <DocumentsSelector maxSelectedFilesCount={1} />
                </Modal>
              </>
            ) : (
              <Link href="/login">
                <Button variant="ghost" className="!font-semibold">
                  ثبت نام / ورود
                </Button>
              </Link>
            )}
          </div>
          <Sidebar
            loggedIn={!!userInfo?._id}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
        </ModalProvider>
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
      </nav>
    </header>
  )
}
