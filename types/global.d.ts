interface IChildren {
  children: React.ReactNode
}

interface IPageProps<A = any, B = any> {
  params: Promise<A>
  searchParams: Promise<B>
}

interface INavigationItem {
  name: string
  href: string
}

interface IListRes<T> {
  page: number
  totalPages: number
  list: Array<T>
}
