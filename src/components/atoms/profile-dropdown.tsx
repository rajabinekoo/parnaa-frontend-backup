'use client'

import { twMerge } from 'tailwind-merge'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

import { stringToGradient } from '@/utils/tools/colorMaker'
import { mobileNumberTruncate } from '@/utils/tools/truncate'
import { useProfileDropdown } from '@/hooks/profile-dropdown.hook'

interface IProfileDropdownProps {
  userInfo: Partial<IUserDto>
}

export const ProfileDropdown: React.FC<IProfileDropdownProps> = ({
  userInfo,
}) => {
  const { items } = useProfileDropdown()
  const displayStr =
    !!userInfo?.name || !!userInfo?.lastname
      ? `${userInfo.name} ${userInfo.lastname}`
      : mobileNumberTruncate(userInfo.mobile as string)
  const dir = !!userInfo?.name || !!userInfo?.lastname ? 'rtl' : 'ltr'

  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton
        className={twMerge(
          '!font-semibold flex items-center justify-center gap-x-3 max-w-[200px]',
          'bg-gray-100 hover:bg-gray-200/80 cursor-pointer px-3 py-1.5 rounded-lg'
        )}
      >
        <div
          className="w-[33px] min-w-[33px] h-[33px] cursor-pointer rounded-full"
          style={{
            background: stringToGradient(displayStr),
          }}
        ></div>
        <span dir={dir} className="line-clamp-1">
          {displayStr}
        </span>
      </MenuButton>

      <MenuItems
        transition
        className="absolute bg-gray-50 left-0 z-10 mt-2 w-56 origin-top-right rounded-xl border border-gray-200 outline-none shadow-md transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <div className="p-1 space-y-1">
          {items.map((item, index) => (
            <MenuItem key={index}>
              <div
                onClick={item.onClick}
                className="cursor-pointer px-3 py-2 text-sm rounded-lg hover:bg-gray-200/50 font-medium flex items-center justify-right gap-x-3"
              >
                <item.Icon />
                <span>{item.label}</span>
              </div>
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  )
}
