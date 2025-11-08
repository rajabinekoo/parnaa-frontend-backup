'use client'

import { JSX, useMemo } from 'react'
import { twMerge } from 'tailwind-merge'

import { ClockIcon } from '../atoms/clock-icon'
import { useDictionary } from '@/hooks/use-dictionary'
import { MicroScopeIcon } from '../atoms/microscope-icon'
import { StatisticBarsIcon } from '../atoms/statistic-bars-icon'

const icons: Record<statisticCardKind, { Icon: IconType }> = {
  'general-situation': { Icon: () => <StatisticBarsIcon /> },
  'analytics-count': { Icon: () => <MicroScopeIcon /> },
  'last-analysis': { Icon: () => <ClockIcon /> },
}

interface IDashboardStatisticCardProps {
  kind: statisticCardKind
  value: string | JSX.Element
}

export const DashboardStatisticCard: React.FC<IDashboardStatisticCardProps> = ({
  kind,
  value,
}) => {
  const { Icon } = icons[kind]
  const { dictionary, locale } = useDictionary()
  const title: Record<statisticCardKind, string> = useMemo(
    () => ({
      'general-situation': dictionary.panel.statistics['general-situation'],
      'analytics-count': dictionary.panel.statistics['analytics-count'],
      'last-analysis': dictionary.panel.statistics['last-analysis'],
    }),
    [dictionary]
  )
  return (
    <div
      className={twMerge(
        'border-2 border-gray-200 rounded-xl',
        'flex lg:flex-row flex-col items-center gap-4 p-4 text-center',
        'lg:p-6 lg:gap-6',
        ['fa'].includes(locale) ? 'lg:text-right' : 'lg:text-left'
      )}
    >
      <div className="w-[56px] h-[56px] rounded-xl bg-gray-100 flex items-center justify-center">
        <Icon />
      </div>
      <div className="space-y-1">
        <p className="line-clamp-1 text-lg font-semibold">{title[kind]}</p>
        {typeof value === 'string' ? (
          <p className="line-clamp-1 text-md font-light">{value}</p>
        ) : (
          value
        )}
      </div>
    </div>
  )
}
