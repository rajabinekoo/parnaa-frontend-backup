'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useAppSelector } from '@/hooks/redux.hook'
import { deleteSession } from '@/utils/tools/session'
import { useDictionary } from '@/hooks/use-dictionary'

interface IAuthGuardProps extends IChildren {
  restrict?: boolean
}

export const AuthGuard: React.FC<IAuthGuardProps> = ({ children }) => {
  const { error, isLoading, info } = useAppSelector((state) => state.userInfo)
  const { push } = useRouter()
  const { locale } = useDictionary()

  useEffect(() => {
    if (isLoading) return undefined
    if (!error && info?._id) return undefined
    appToast('error', appMessage[locale].expiration)
    deleteSession()
    push('/login')
  }, [isLoading, error, info])

  return <>{children}</>
}
