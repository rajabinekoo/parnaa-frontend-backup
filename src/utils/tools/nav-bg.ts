export const bgExtractor = (pathname: string) => {
  switch (pathname) {
    case '/login':
      return 'bg-primary-100'
    case '/registration':
      return 'bg-primary-100'
    default:
      return 'bg-gray-50'
  }
}
