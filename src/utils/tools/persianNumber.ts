export const convertToEnglishDigits = (input: string) => {
  return input.replace(/[۰-۹]/g, (d) =>
    String.fromCharCode(d.charCodeAt(0) - 1728)
  )
}
