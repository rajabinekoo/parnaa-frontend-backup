'use client'

import Image from 'next/image'
import { twMerge } from 'tailwind-merge'
import { IoChevronDown } from 'react-icons/io5'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

import { useDictionary } from '@/hooks/use-dictionary'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'

interface Item {
  name: string
  locale: Locale
}

const icons = {
  fa: '/countries/ir.png',
  en: '/countries/uk.png',
}

const items: Item[] = [
  {
    name: 'فارسی',
    locale: 'fa',
  },
  {
    name: 'English',
    locale: 'en',
  },
]

export const ChangeLanguage: React.FC = () => {
  const { locale, direction } = useDictionary()
  const pathname = usePathname()
  const { push } = useRouter()

  const redirectedPathname = (locale: Locale) => {
    if (!pathname) return '/'
    const segments = pathname.split('/')
    segments[1] = locale
    return segments.join('/')
  }

  const changeLanguage = async (locale: Locale) => {
    await fetch('/api/set-locale', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locale }),
    })
    push(redirectedPathname(locale))
  }

  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton className="flex items-center cursor-pointer">
        <div className="w-[32px] h-[32px] relative">
          <Image src={icons[locale]} fill alt="" />
        </div>
      </MenuButton>

      <MenuItems
        transition
        className={twMerge(
          'absolute bg-gray-50 z-10 mt-2 w-56 origin-top-right rounded-xl',
          'border border-gray-200 outline-none shadow-md transition',
          'data-closed:scale-95 data-closed:transform data-closed:opacity-0',
          'data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in',
          direction === 'ltr' ? 'right-0' : 'left-0'
        )}
      >
        <div className="p-1 space-y-1">
          {items.map((el, index) => (
            <MenuItem key={index}>
              <div
                onClick={() => changeLanguage(el.locale)}
                className={twMerge(
                  'cursor-pointer px-3 py-2 text-sm rounded-lg hover:bg-gray-200/50',
                  'font-medium flex items-center justify-right gap-x-3'
                )}
              >
                <div className="w-[32px] h-[32px] relative">
                  <Image src={icons[el.locale]} fill alt="" />
                </div>
                <span>{el.name}</span>
              </div>
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  )
}
