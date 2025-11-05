'use client'

import { twMerge } from 'tailwind-merge'
import { IoChevronDown } from 'react-icons/io5'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

import { useDictionary } from '@/hooks/use-dictionary'
import { ModalProvider } from '@/providers/modal.provider'
import { useProfileDropdown } from '@/hooks/profile-dropdown.hook'
import { DocumentUploader } from '../organisms/documents/upload-file-modal'

export const ProfileDropdown: React.FC = () => {
  const { items } = useProfileDropdown()
  const { dictionary, direction } = useDictionary()

  return (
    <ModalProvider>
      <DocumentUploader selfControl={false} />
      <Menu as="div" className="relative inline-block">
        <MenuButton
          className={twMerge(
            '!font-semibold flex items-center justify-center gap-x-3 max-w-[200px]',
            'bg-primary-200/50 hover:bg-primary-200 cursor-pointer px-3 py-1.5 rounded-lg'
          )}
        >
          <span className="line-clamp-1">{dictionary.navbar.myAccount}</span>
          <IoChevronDown className="h-4 w-4" />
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
            {items.map((item, index) => (
              <MenuItem key={index}>
                <div
                  onClick={item.onClick}
                  className={twMerge(
                    'cursor-pointer px-3 py-2 text-sm rounded-lg hover:bg-gray-200/50',
                    'font-medium flex items-center justify-right gap-x-3'
                  )}
                >
                  <item.Icon />
                  <span>{item.label}</span>
                </div>
              </MenuItem>
            ))}
          </div>
        </MenuItems>
      </Menu>
    </ModalProvider>
  )
}
