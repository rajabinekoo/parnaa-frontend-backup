'use client'

import { useMemo } from 'react'

import { IoMdExit } from 'react-icons/io'
import { FaRegUser } from 'react-icons/fa'
import { useRouter } from 'next/navigation'
import { HiOutlineCog } from 'react-icons/hi2'

import { useDictionary } from './use-dictionary'
import { deleteSession } from '@/utils/tools/session'
import { useAppDispatch, useAppSelector } from './redux.hook'
import { userInfoActions } from '@/utils/redux/user-info.slice'
import { convertLocaleLink } from '@/utils/link'

const icons = [
  () => <FaRegUser className="w-5 h-5" />,
  () => <HiOutlineCog className="w-5 h-5" />,
  () => <IoMdExit className="w-5 h-5" />,
]

export const useProfileDropdown = () => {
  const { push } = useRouter()
  const { dictionary, locale } = useDictionary()
  const dispatch = useAppDispatch()
  const { isLoading, info } = useAppSelector((state) => state.userInfo)

  const items = useMemo(() => {
    if (isLoading) return []
    if (!info) return []
    const menuItems = dictionary.navbar.dropdown.items.map((el, index) => ({
      label: el.label,
      Icon: icons[index],
      onClick: () => push(convertLocaleLink(el.link, locale)),
    })) as Array<IProfileMenu>
    menuItems.push({
      label: dictionary.navbar.logout,
      onClick: () => {
        deleteSession()
        dispatch(userInfoActions.clear())
        push('/login')
      },
      Icon: () => <IoMdExit className="w-5 h-5" />,
    })
    return menuItems
  }, [isLoading, info])

  return { items }
}
