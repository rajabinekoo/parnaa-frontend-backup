interface IChildren {
  children: React.ReactNode
}

interface IPageProps<A = any, B = any> {
  params: Promise<A>
  searchParams: Promise<B>
}

interface IListRes<T> {
  page: number
  totalPages: number
  totalItems: number
  list: Array<T>
}

interface IPagination {
  page?: number
  limit?: number
}

type Locale = 'fa' | 'en'

interface ILangParam {
  lang: Locale
}

interface IApiParams<T = undefined> {
  params: T
  lang: Locale
}
