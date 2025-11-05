const bgPatterns: { pattern: RegExp; className: string }[] = [
  { pattern: /\/login/, className: 'bg-primary-100' },
  { pattern: /\/confirm/, className: 'bg-primary-100' },
  { pattern: /\/registration/, className: 'bg-primary-100' },
]

export const bgExtractor = (pathname: string) => {
  const found = bgPatterns.find(({ pattern }) => pattern.test(pathname))
  return found ? found.className : 'bg-gray-50'
}
