'use client'

import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { useAppDispatch } from '@/hooks/redux.hook'
import { userInfoActions } from '@/utils/redux/user-info.slice'
import { getProfileService } from '@/apis/services/auth.service'

export const UserInfoProvider: React.FC<IChildren> = ({ children }) => {
  const dispatch = useAppDispatch()
  const userInfo = useQuery({
    queryKey: ['get-user-info'],
    queryFn: getProfileService,
  })

  useEffect(() => {
    if (!userInfo.isSuccess) return
    dispatch(userInfoActions.setUserInfo(userInfo.data))
  }, [userInfo.isSuccess, userInfo.data])

  useEffect(() => {
    if (!userInfo.isError) return
    dispatch(userInfoActions.clear())
  }, [userInfo.isError])

  return <>{children}</>
}
