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
  status: detailsStatus
}

interface INavigationItem {
  name: string
  href: string
  Icon: IconType
}

interface IInputProps
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  error?: string
  label?: string
  icon?: React.JSX.Element
}

interface ITextareaProps
  extends React.DetailedHTMLProps<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  > {
  error?: string
  label?: string
  icon?: React.JSX.Element
}

interface ITabItem {
  name: string
  href: string
}

interface IAnalysisContent {
  fileId: string
  contentId: number
}
