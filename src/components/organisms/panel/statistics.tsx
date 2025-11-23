'use client'

import { useContext, useMemo } from 'react'

import { useDictionary } from '@/hooks/use-dictionary'
import { HealthStatusContext } from '@/providers/health-status.provider'
import { DashboardStatisticCard } from '@/components/molecules/dashboard-statistic-card'
import {
  timeToPersianlocale,
  timeToGregorianLocale,
} from '@/utils/tools/persianTime'

const SkeletonValue: React.FC = () => {
  return (
    <div className="bg-gray-300 w-full max-w-[100px] h-3 mt-2 rounded-lg animate-pulse"></div>
  )
}

export const PanelStatistics: React.FC = () => {
  const { loading, lastFile, filesCount } = useContext(HealthStatusContext)
  const { locale, dictionary } = useDictionary()

  const date = useMemo(() => {
    if (loading) return <SkeletonValue />
    if (!lastFile)
      return (
        <span className="text-small">{`${dictionary.auxiliary.unknown} ${dictionary.auxiliary.date}`}</span>
      )
    return ['fa'].includes(locale)
      ? timeToPersianlocale(new Date(lastFile.createdAt))
      : timeToGregorianLocale(new Date(lastFile.createdAt))
  }, [lastFile, loading, dictionary])

  return (
    <section className="grid gap-3 md:gap-5 grid-cols-1 sm:grid-cols-3 mx-auto max-w-[400px] sm:max-w-[100%]">
      <DashboardStatisticCard
        value={
          loading ? (
            <SkeletonValue />
          ) : (
            `${filesCount || 1} ${dictionary.auxiliary.test}`
          )
        }
        kind="analytics-count"
      />
      <DashboardStatisticCard value={date} kind="last-analysis" />
      <DashboardStatisticCard
        value={lastFile?.fileLabResultOverallStatus || <SkeletonValue />}
        kind="general-situation"
      />
    </section>
  )
}
