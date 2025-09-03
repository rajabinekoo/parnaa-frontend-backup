'use client'

import { useEffect } from 'react'

import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'

import { appToast } from '@/utils/toast'
import { appMessage } from '@/utils/messages'
import { useAppDispatch } from '@/hooks/redux.hook'
import { deleteSession } from '@/utils/tools/session'
import { getProfileService } from '@/apis/services/auth.service'
import { userInfoActions } from '@/utils/redux/user-info.slice'

interface IAuthGuardProps extends IChildren {
  restrict?: boolean
}

export const AuthGuard: React.FC<IAuthGuardProps> = ({
  children,
  restrict = true,
}) => {
  const { push } = useRouter()
  const dispatch = useAppDispatch()
  const userInfo = useQuery({
    queryKey: ['get-user-profile'],
    queryFn: getProfileService,
  })

  useEffect(() => {
    if (!userInfo.isSuccess) return
    dispatch(userInfoActions.setUserInfo(userInfo.data))
  }, [userInfo.isSuccess, userInfo.data])

  useEffect(() => {
    if (!restrict) return
    if (userInfo.isPending) return
    if (!userInfo.isError) return
    appToast('error', appMessage.expiration)
    deleteSession()
    push('/login')
  }, [userInfo.isPending, userInfo.isError, restrict])

  return <>{children}</>
}
