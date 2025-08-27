const bgs: Record<string, string> = {
  '/login': 'bg-primary-100',
  '/confirm': 'bg-primary-100',
  '/registration': 'bg-primary-100',
}

const hiddenRoutes: Record<string, boolean> = {
  '/chat': true,
  '/account': true,
  '/documents': true,
}

export const bgExtractor = (pathname: string) => {
  return bgs[pathname] || 'bg-gray-50'
}

export const isNavHidden = (pathname: string) => {
  return hiddenRoutes[pathname] || false
}

export const dashboardPagesName: Record<string, string> = {
  '/chat': 'مشاوره پزشکی',
  '/documents': 'مدیریت مدارک پزشکی',
  '/account': 'حساب کاربری',
}
