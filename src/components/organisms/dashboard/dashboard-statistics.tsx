import { DashboardStatisticCard } from '@/components/molecules/dashboard-statistic-card'

export const DashboardStatistics: React.FC = () => {
  return (
    <section className="grid gap-3 md:gap-5 grid-cols-1 sm:grid-cols-3 mx-auto max-w-[400px] sm:max-w-[100%]">
      <DashboardStatisticCard value="2 آزمایش" kind="analytics-count" />
      <DashboardStatisticCard value="۱۴۰۴/۰۶/۲۰" kind="last-analysis" />
      <DashboardStatisticCard value="نرمال" kind="general-situation" />
    </section>
  )
}
