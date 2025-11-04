'use client'

import { useContext, useMemo } from 'react'

import { timeToPersianlocale } from '@/utils/tools/persianTime'
import { HealthStatusContext } from '@/providers/health-status.provider'
import { DashboardStatisticCard } from '@/components/molecules/dashboard-statistic-card'

const SkeletonValue: React.FC = () => {
  return (
    <div className="bg-gray-300 w-full max-w-[100px] h-3 mt-2 rounded-lg animate-pulse"></div>
  )
}

export const PanelStatistics: React.FC = () => {
  const { loading, lastFile, filesCount } = useContext(HealthStatusContext)

  const date = useMemo(() => {
    if (loading) return <SkeletonValue />
    if (!lastFile) return <span className="text-small">تاریخ نامشخص</span>
    return timeToPersianlocale(new Date(lastFile.createdAt))
  }, [lastFile, loading])

  return (
    <section className="grid gap-3 md:gap-5 grid-cols-1 sm:grid-cols-3 mx-auto max-w-[400px] sm:max-w-[100%]">
      <DashboardStatisticCard
        value={loading ? <SkeletonValue /> : `${filesCount || 1} آزمایش`}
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
