'use client'

import { useMemo } from 'react'

import { IoMdExit } from 'react-icons/io'
import { FaRegUser } from 'react-icons/fa'
import { useRouter } from 'next/navigation'
import { HiOutlineCog } from 'react-icons/hi2'

import { deleteSession } from '@/utils/tools/session'
import { useAppDispatch, useAppSelector } from './redux.hook'
import { userInfoActions } from '@/utils/redux/user-info.slice'

export const useProfileDropdown = () => {
  const { push } = useRouter()
  const dispatch = useAppDispatch()
  const { isLoading, info } = useAppSelector((state) => state.userInfo)

  const items = useMemo(() => {
    if (isLoading) return []
    if (!info) return []
    return [
      {
        label: 'پنل کاربری',
        onClick: () => push('/documents'),
        Icon: () => <FaRegUser className="w-5 h-5" />,
      },
      {
        label: 'اطلاعات کاربری',
        onClick: () => push('/account'),
        Icon: () => <HiOutlineCog className="w-5 h-5" />,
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
