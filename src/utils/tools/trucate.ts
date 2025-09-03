export const mobileNumberTrucate = (mobile: string, start = 3, end = 4) => {
  return `0${mobile.slice(0, start)}...${mobile.slice(end)}`
}
