export const timeToPersianlocale = (value: string | Date) => {
  return new Intl.DateTimeFormat('fa-IR').format(new Date(value))
}
