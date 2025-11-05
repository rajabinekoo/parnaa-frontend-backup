export const i18n = {
  defaultLocale: 'fa',
  locales: ['fa', 'en'],
} as const

export const directions: Record<string, 'ltr' | 'rtl'> = {
  en: 'ltr',
  fa: 'rtl',
}
