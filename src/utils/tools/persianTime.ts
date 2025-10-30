export const timeToPersianlocale = (value: string | Date) => {
  return new Intl.DateTimeFormat('fa-IR').format(new Date(value))
}

export function toPersianDigits(date: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return date.replace(/\d/g, (digit) => persianDigits[Number(digit)])
}
