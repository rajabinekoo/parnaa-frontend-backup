interface IChildren {
  children: React.ReactNode
}

interface IPageProps<A = any, B = any> {
  params: Promise<A>
  searchParams: Promise<B>
}
