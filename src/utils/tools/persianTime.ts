import jalaliMoment from 'moment-jalaali'
jalaliMoment.loadPersian({ usePersianDigits: false })

export const timeToPersianlocale = (value: string | Date) => {
  return new Intl.DateTimeFormat('fa-IR').format(new Date(value))
}

export const timeToGregorianLocale = (value: string | Date) => {
  return new Intl.DateTimeFormat('en-US').format(new Date(value))
}

export const timeToHijriLocale = (value: string | Date) => {
  return new Intl.DateTimeFormat('ar-SA', {
    calendar: 'islamic-umalqura',
  }).format(new Date(value))
}

export function toPersianDigits(date: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return date.replace(/\d/g, (digit) => persianDigits[Number(digit)])
}

export const persianDateToPesianLocale = (value: string | Date) => {
  const gregorian = jalaliMoment(value, 'jYYYY/jMM/jDD').toDate()
  return timeToPersianlocale(gregorian)
}

export const persianDateToGregorianLocale = (value: string | Date) => {
  const gregorian = jalaliMoment(value, 'jYYYY/jMM/jDD').toDate()
  return timeToGregorianLocale(gregorian)
}

export const persianDateToHijriLocale = (value: string | Date) => {
  const gregorian = jalaliMoment(value, 'jYYYY/jMM/jDD').toDate()
  return timeToHijriLocale(gregorian)
}
