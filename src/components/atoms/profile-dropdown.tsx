'use client'

import { useContext, useMemo } from 'react'
import { twMerge } from 'tailwind-merge'
import { IoMdExit } from 'react-icons/io'
import { FaRegUser } from 'react-icons/fa'
import { useRouter } from 'next/navigation'
import { HiOutlineCog } from "react-icons/hi";
import { RiChatNewLine } from 'react-icons/ri'
import { HiOutlineDocumentDuplicate } from 'react-icons/hi2'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

import { useAppDispatch } from '@/hooks/redux.hook'
import { deleteSession } from '@/utils/tools/session'
import { ModalContext } from '@/providers/modal.provider'
import { stringToGradient } from '@/utils/tools/colorMaker'
import { mobileNumberTruncate } from '@/utils/tools/truncate'
import { userInfoActions } from '@/utils/redux/user-info.slice'

interface IProfileDropdownProps {
  userInfo: Partial<IUserDto>
}

export const ProfileDropdown: React.FC<IProfileDropdownProps> = ({
  userInfo,
}) => {
  const { push } = useRouter()
  const dispatch = useAppDispatch()
  const { setOpen } = useContext(ModalContext)

  const displayStr =
    !!userInfo?.name || !!userInfo?.lastname
      ? `${userInfo.name} ${userInfo.lastname}`
      : mobileNumberTruncate(userInfo.mobile as string)
  const dir = !!userInfo?.name || !!userInfo?.lastname ? 'rtl' : 'ltr'

  const items: Array<IProfileMenu> = useMemo(
    () =>
      [
        {
          label: 'تحلیل آزمایش',
          onClick: () => setOpen(true),
          Icon: () => <RiChatNewLine className="w-5 h-5" />,
        },
        {
          label: 'حساب کاربری',
          onClick: () => push('/dashboard'),
          Icon: () => <FaRegUser className="w-5 h-5" />,
        },
        {
          label: 'تنظیمات',
          onClick: () => push('/account'),
          Icon: () => <HiOutlineCog className="w-5 h-5" />,
        },
        {
          label: 'مدیریت مدارک',
          onClick: () => push('/documents'),
          Icon: () => <HiOutlineDocumentDuplicate className="w-5 h-5" />,
        },
        {
          label: 'خروج از حساب',
          onClick: () => {
            deleteSession()
            dispatch(userInfoActions.clear())
            push('/login')
          },
          Icon: () => <IoMdExit className="w-5 h-5" />,
        },
      ] as Array<IProfileMenu>,
    []
  )

  return (
    <Menu as="div" className="relative inline-block">
      <MenuButton
        className={twMerge(
          '!font-semibold flex items-center justify-center gap-x-3',
          'bg-gray-100 hover:bg-gray-200/80 cursor-pointer px-3 py-1.5 rounded-lg'
        )}
      >
        <div
          className="w-[33px] h-[33px] cursor-pointer rounded-full"
          style={{
            background: stringToGradient(displayStr),
          }}
        ></div>
        <span dir={dir}>{displayStr}</span>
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
