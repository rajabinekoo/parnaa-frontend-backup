'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useAppSelector } from '@/hooks/redux.hook'
import { deleteSession } from '@/utils/tools/session'

interface IAuthGuardProps extends IChildren {
  restrict?: boolean
}

export const AuthGuard: React.FC<IAuthGuardProps> = ({
  children,
  restrict = true,
}) => {
  const { push } = useRouter()
  const {
    error,
    isLoading,
    info: userInfo,
  } = useAppSelector((state) => state.userInfo)

  useEffect(() => {
    if (!!userInfo) return undefined
    if (!restrict) return undefined
    if (isLoading) return undefined
    if (!error) return undefined
    appToast('error', appMessage.expiration)
    deleteSession()
    push('/login')
  }, [isLoading, error, restrict, userInfo])

  return <>{children}</>
}
