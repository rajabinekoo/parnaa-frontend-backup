export const mobileNumberTruncate = (mobile: string, start = 3, end = 4) => {
  if (!mobile) return ''
  const len = mobile.length
  return `0${mobile.slice(0, start)}...${mobile.slice(len - end, len)}`
}
