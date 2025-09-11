type IconType = (props: IconBaseProps) => React.ReactNode

interface ISelectInputItem {
  value?: string
  label: string
}

interface IProfileMenu {
  Icon: IconType
  label: string
  onClick: MouseEventHandler<HTMLDivElement>
}
