type IconType = (props: IconBaseProps) => React.ReactNode
type statisticCardKind =
  | 'general-situation'
  | 'last-analysis'
  | 'analytics-count'

interface ISelectInputItem {
  value?: string
  label: string
}

interface IProfileMenu {
  Icon: IconType
  label: string
  onClick: MouseEventHandler<HTMLDivElement>
}

interface IAnalyticHistory {
  title: string
  createdAt: string
  status: string
}

interface INavigationItem {
  name: string
  href: string
  Icon: IconType
}
