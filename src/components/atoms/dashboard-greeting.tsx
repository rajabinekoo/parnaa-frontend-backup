'use client'

import { useAppSelector } from '@/hooks/redux.hook'
import { useDictionary } from '@/hooks/use-dictionary'
import { mobileNumberTruncate } from '@/utils/tools/truncate'

export const DashboardGreeting: React.FC = () => {
  const { info, isLoading } = useAppSelector((state) => state.userInfo)
  const { dictionary } = useDictionary()

  const displayStr =
    !!info?.name || !!info?.lastname
      ? `${info.name} ${info.lastname}`
      : mobileNumberTruncate(info.mobile as string)
  const dir = !!info?.name || !!info?.lastname ? 'rtl' : 'ltr'

  return (
    <div className="space-y-3">
      {isLoading ? (
        <>
          <div className="w-[150px] h-[25px] bg-gray-300 rounded-lg animate-pulse"></div>
          <div className="w-[200px] h-[20px] bg-gray-300 rounded-lg animate-pulse"></div>
        </>
      ) : (
        <>
          <div className="font-semibold text-lg md:text-xl line-clamp-1 text-right flex gap-x-2">
            {dir === 'ltr' && <span key={1}>{dictionary.auxiliary.user}</span>}
            <span className="line-clamp-1" key={2} dir={dir}>
              {displayStr}
            </span>
          </div>
          <p>{dictionary.panel.welcome}</p>
        </>
      )}
    </div>
  )
}
