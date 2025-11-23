'use client'

import { AxiosError } from 'axios'
import { useQuery } from '@tanstack/react-query'
import { createContext, useEffect } from 'react'

import { useAppDispatch } from '@/hooks/redux.hook'
import { useErrorHandler } from '@/utils/errorHandler'
import { useDictionary } from '@/hooks/use-dictionary'
import { userInfoActions } from '@/utils/redux/user-info.slice'
import { getProfileService } from '@/apis/services/auth.service'

interface IUserInfoProviderContext {
  refetchUserInfo: () => Promise<void>
}

export const UserInfoProviderContext = createContext<IUserInfoProviderContext>({
  refetchUserInfo: async () => undefined,
})

export const UserInfoProvider: React.FC<IChildren> = ({ children }) => {
  const { extractAxiosError } = useErrorHandler()
  const dispatch = useAppDispatch()
  const { locale } = useDictionary()
  const userInfo = useQuery({
    queryKey: ['get-user-info'],
    queryFn: () => getProfileService({ lang: locale, params: undefined }),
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
    dispatch(userInfoActions.setUserInfo(userInfo.data))
  }, [userInfo.isSuccess, userInfo.data])

  useEffect(() => {
    if (!userInfo.isError) return
    dispatch(userInfoActions.setError(userInfo.error as AxiosError))
  }, [userInfo.isError])

  return (
    <UserInfoProviderContext.Provider value={{ refetchUserInfo }}>
      {children}
    </UserInfoProviderContext.Provider>
  )
}
