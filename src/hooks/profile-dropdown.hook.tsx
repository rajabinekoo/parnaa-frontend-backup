'use client'

import { useContext, useMemo } from 'react'

import { IoMdExit } from 'react-icons/io'
import { FaRegUser } from 'react-icons/fa'
import { useRouter } from 'next/navigation'
import { RiChatNewLine } from 'react-icons/ri'
import { HiOutlineCog, HiOutlineDocumentDuplicate } from 'react-icons/hi2'

import { deleteSession } from '@/utils/tools/session'
import { ModalContext } from '@/providers/modal.provider'
import { useAppDispatch, useAppSelector } from './redux.hook'
import { userInfoActions } from '@/utils/redux/user-info.slice'

export const useProfileDropdown = () => {
  const { push } = useRouter()
  const dispatch = useAppDispatch()
  const { setOpen } = useContext(ModalContext)
  const { isLoading, info } = useAppSelector((state) => state.userInfo)

  const items = useMemo(() => {
    if (isLoading) return []
    if (!info) return []
    return [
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
    ] as Array<IProfileMenu>
  }, [isLoading, info])

  return { items }
}
