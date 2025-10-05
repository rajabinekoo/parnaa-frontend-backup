'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppSelector } from '@/hooks/redux.hook'

export const CheckAuthProvider: React.FC<IChildren> = ({ children }) => {
  const { push } = useRouter()
  const { info: userInfo } = useAppSelector((state) => state.userInfo)

  useEffect(() => {
    if (!!userInfo?._id) push('/documents')
  }, [userInfo])

  return <>{children}</>
}
