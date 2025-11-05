'use client'

import { Dispatch, SetStateAction, useContext, useMemo, useState } from 'react'

import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import { IoMdLogIn } from 'react-icons/io'
import { usePathname } from 'next/navigation'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { MdOutlineFileUpload } from 'react-icons/md'
import { Dialog, DialogPanel } from '@headlessui/react'
import { PiContactlessPaymentBold } from 'react-icons/pi'
import { RiBloggerLine, RiInformation2Line } from 'react-icons/ri'

import { bgExtractor } from '@/utils/tools/nav'
import { convertLocaleLink } from '@/utils/link'
import { useAppSelector } from '@/hooks/redux.hook'
import { AppLogo } from '@/components/atoms/app-logo'
import { Button } from '@/components/molecules/button'
import { useDictionary } from '@/hooks/use-dictionary'
import { ProfileDropdown } from '../atoms/profile-dropdown'
import { DocumentUploader } from './documents/upload-file-modal'
import { useProfileDropdown } from '@/hooks/profile-dropdown.hook'
import { ModalContext, ModalProvider } from '@/providers/modal.provider'
import { ChangeLanguage } from '../molecules/overlays/change-language'

const navigationIcons = [
  <RiInformation2Line className="w-5 h-5" />,
  <RiBloggerLine className="w-5 h-5" />,
  <PiContactlessPaymentBold className="w-5 h-5" />,
]

const UploadDocumentDropdown: React.FC = () => {
  const { setOpen } = useContext(ModalContext)
  const { dictionary } = useDictionary()
  return (
    <Button
      onClick={() => setOpen(true)}
      variant="ghost"
      color="gray"
      className={twMerge(
        '!font-semibold flex items-center justify-center gap-x-3 max-w-[200px]',
        'cursor-pointer px-3 py-1.5 rounded-lg'
      )}
    >
      <span className="line-clamp-1">{dictionary.navbar.uploadDocument}</span>
      <MdOutlineFileUpload className="h-5 w-5" />
    </Button>
  )
}

interface IMobileMenu {
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>
}

const UploadDocumentNavbar: React.FC<IMobileMenu> = ({ setMobileMenuOpen }) => {
  const { setOpen } = useContext(ModalContext)
  const { dictionary } = useDictionary()
  return (
    <div
      onClick={() => {
        setMobileMenuOpen(false)
        setOpen(true)
      }}
      className={twMerge(
        '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50',
        'cursor-pointer flex items-center justify-start gap-4'
      )}
    >
      <MdOutlineFileUpload className="w-5 h-5" />
      <span>{dictionary.navbar.uploadDocument}</span>
    </div>
  )
}

interface ISidebarProps extends IMobileMenu {
  loggedIn?: boolean
  mobileMenuOpen: boolean
}

const Sidebar: React.FC<ISidebarProps> = ({
  loggedIn = false,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const { items } = useProfileDropdown()
  const { dictionary, locale } = useDictionary()
  return (
    <Dialog
      open={mobileMenuOpen}
      onClose={setMobileMenuOpen}
      className="lg:hidden z-40 fixed left-0 top-0 w-screen h-screen"
    >
      <div className="fixed inset-0 z-10 bg-gray-700/50" />
      <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
        <div className="flex items-center gap-x-6">
          <Link href="/" className="-m-1.5 p-1.5 me-auto">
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
                  {dictionary.navbar.login}
                </Link>
              )}
              {dictionary.navbar.links.map((item, index) => (
                <Link
                  key={index}
                  href={convertLocaleLink(item.link, locale)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={twMerge(
                    '-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50',
                    'cursor-pointer flex items-center justify-start gap-4'
                  )}
                >
                  {navigationIcons[index]}
                  {item.label}
                </Link>
              ))}
              {loggedIn && (
                <UploadDocumentNavbar setMobileMenuOpen={setMobileMenuOpen} />
              )}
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
  const { dictionary, locale } = useDictionary()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isLoading, info: userInfo } = useAppSelector(
    (state) => state.userInfo
  )

  const bgColor = useMemo(() => {
    return bgExtractor(pathname)
  }, [pathname])

  return (
    <ModalProvider>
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
          <div className="flex gap-x-20 items-center">
            <div className="flex lg:flex-1">
              <Link href="/" className="-m-1.5 p-1.5">
                <AppLogo className="w-[56px] h-[56px]" />
              </Link>
            </div>
            <div className="hidden lg:flex lg:gap-x-12">
              {dictionary.navbar.links.map((item, index) => (
                <Link
                  key={index}
                  href={convertLocaleLink(item.link, locale)}
                  className="font-semibold text-gray-900 hover:underline whitespace-nowrap text-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-x-6 justify-end w-full">
            <div className="hidden flex-1 items-center justify-end gap-x-6 sm:flex">
              {isLoading ? (
                <div className="h-[40px] w-[200px] bg-gray-300 animate-pulse rounded-lg flex justify-center items-center">
                  {dictionary.navbar.loadingAccount}
                </div>
              ) : !!userInfo?._id ? (
                <div className="flex gap-x-2">
                  <UploadDocumentDropdown />
                  <ProfileDropdown />
                </div>
              ) : (
                <Link href="/login">
                  <Button variant="ghost" className="!font-semibold">
                    {dictionary.navbar.login}
                  </Button>
                </Link>
              )}
            </div>
            <ChangeLanguage />
          </div>
          <Sidebar
            loggedIn={!!userInfo?._id}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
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
      <DocumentUploader selfControl={false} />
    </ModalProvider>
  )
}
