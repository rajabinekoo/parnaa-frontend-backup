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

export const AuthGuard: React.FC<IAuthGuardProps> = ({ children }) => {
  const { push } = useRouter()
  const { error, isLoading, info } = useAppSelector((state) => state.userInfo)

  useEffect(() => {
    if (isLoading) return undefined
    if (!error && info?._id) return undefined
    appToast('error', appMessage.expiration)
    deleteSession()
    push('/login')
  }, [isLoading, error, info])

  return <>{children}</>
}
