import 'server-only'

export const dictionaries = {
  fa: () => import('../dictionaries/fa.json').then((m) => m.default),
  en: () => import('../dictionaries/en.json').then((m) => m.default),
}

export const getDictionary = async (locale: Locale) =>
  dictionaries[locale as Locale]?.() ?? dictionaries.fa()

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>

export const getDictionaries = async (): Promise<Record<string, Dictionary>> => {
  const [fa, en] = await Promise.all([
    dictionaries.fa(),
    dictionaries.en(),
  ])

  return { fa, en }
}
