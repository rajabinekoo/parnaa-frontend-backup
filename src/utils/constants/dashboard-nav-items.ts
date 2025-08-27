import { IconType } from 'react-icons'
import {
  HiOutlineUser,
  HiOutlinePencilSquare,
  HiOutlineDocumentDuplicate,
} from 'react-icons/hi2'

export const DashboardNavItems: Array<
  INavigationItem & { element: 'a' | 'link'; Icon: IconType }
> = [
  { name: 'چت جدید', href: '/chat', element: 'a', Icon: HiOutlinePencilSquare },
  {
    name: 'مدیریت مدارک',
    href: '/documents',
    element: 'link',
    Icon: HiOutlineDocumentDuplicate,
  },
  {
    name: 'حساب کاربری',
    href: '/profile',
    element: 'link',
    Icon: HiOutlineUser,
  },
]
