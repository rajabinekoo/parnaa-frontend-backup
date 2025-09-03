interface ISignupReqDto {
  name: string
  lastname: string
  mobile: string
  birthDate?: string // '1990-10-10'
  gender?: gender
  password: string
  role: 'patient' | 'doctor' | 'user'
}

interface IRequestOtpDto {
  mobile: string
}

interface IVerifyOtpReqDto {
  code: string
  mobile: string
}

interface IVerifyOtpResDto {
  access_token: string
  expires_in: number
}

interface IUpdateProfileReqDto {
  name?: string
  lastname?: string
  gender?: gender
  birthDate?: string
  weight?: number
  height?: number
}
