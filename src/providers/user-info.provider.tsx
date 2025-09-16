'use client'

import { createContext, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { useAppDispatch } from '@/hooks/redux.hook'
import { userInfoActions } from '@/utils/redux/user-info.slice'
import { getProfileService } from '@/apis/services/auth.service'
import { extractAxiosError } from '@/utils/errorHandler'

interface IUserInfoProviderContext {
  refetchUserInfo: () => Promise<void>
}

export const UserInfoProviderContext = createContext<IUserInfoProviderContext>({
  refetchUserInfo: async () => undefined,
})

export const UserInfoProvider: React.FC<IChildren> = ({ children }) => {
  const dispatch = useAppDispatch()
  const userInfo = useQuery({
    queryKey: ['get-user-info'],
    queryFn: getProfileService,
  })

  const refetchUserInfo = async () => {
    const result = await userInfo.refetch()
    if (result.isSuccess) {
      dispatch(userInfoActions.setUserInfo(result.data))
    } else if (result.isError) {
      extractAxiosError(result.error)
      dispatch(userInfoActions.clear())
    }
  }

  useEffect(() => {
    if (!userInfo.isSuccess) return
    console.log(userInfo.data)
    dispatch(userInfoActions.setUserInfo(userInfo.data))
  }, [userInfo.isSuccess, userInfo.data])

  useEffect(() => {
    if (!userInfo.isError) return
    dispatch(userInfoActions.clear())
  }, [userInfo.isError])

  return (
    <UserInfoProviderContext.Provider value={{ refetchUserInfo }}>
      {children}
    </UserInfoProviderContext.Provider>
  )
}
