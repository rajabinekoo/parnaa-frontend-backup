export const convertLocaleLink = (link: string, lang: Locale) => {
  if (/^http/g.test(link)) return link
  return `/${lang}/${link.replace(/^\//g, '')}`
}
