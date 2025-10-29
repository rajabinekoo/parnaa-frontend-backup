export function naChecker(value?: string | null) {
  if (!value) return '-'
  return value.replace(/(n|N)\/?(a|A)/g, '').trim() || '-'
}
