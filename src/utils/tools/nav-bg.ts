const bgs: Record<string, string> = {
  '/login': 'bg-primary-100',
  '/confirm': 'bg-primary-100',
  '/registration': 'bg-primary-100',
}

export const bgExtractor = (pathname: string) => {
  return bgs[pathname] || 'bg-gray-50'
}
