'use client'

import { useAppSelector } from '@/hooks/redux.hook'
import { mobileNumberTruncate } from '@/utils/tools/truncate'

export const DashboardGreeting: React.FC = () => {
  const { info: userInfo, isLoading } = useAppSelector(
    (state) => state.userInfo
  )

  const displayStr =
    !!userInfo?.name || !!userInfo?.lastname
      ? `${userInfo.name} ${userInfo.lastname}`
      : mobileNumberTruncate(userInfo.mobile as string)
  const dir = !!userInfo?.name || !!userInfo?.lastname ? 'rtl' : 'ltr'

  return (
    <div className="space-y-3">
      {isLoading ? (
        <>
          <div className="w-[150px] h-[25px] bg-gray-300 rounded-lg animate-pulse"></div>
          <div className="w-[200px] h-[20px] bg-gray-300 rounded-lg animate-pulse"></div>
        </>
      ) : (
        <>
          <p className="font-semibold text-lg md:text-xl line-clamp-1">
            {displayStr}
          </p>
          <p>به پرنا خوش آمدی!</p>
        </>
      )}
    </div>
  )
}
