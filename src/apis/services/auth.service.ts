import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type signupType = (_: ISignupReqDto) => Promise<IUserDto>
export const signupService: signupType = async (body) => {
  const client = getAxiosClient()
  const response = await client.post(urls.auth.signup, body)
  return response.data
}

type requestOtpType = (_: IRequestOtpDto) => Promise<void>
export const requestOtpService: requestOtpType = async (body) => {
  const client = getAxiosClient({ skipAuth: true })
  await client.post(urls.auth.requestOtp, body)
}


type verifyOtpType = (_: IVerifyOtpReqDto) => Promise<IVerifyOtpResDto>
export const verifyOtpService: verifyOtpType = async (body) => {
  const client = getAxiosClient({ skipAuth: true })
  const response = await client.post(urls.auth.verifyOtp, body)
  return response.data
}

type getProfileType = () => Promise<IUserDto>
export const getProfileService: getProfileType = async () => {
  const client = getAxiosClient()
  const response = await client.get(urls.auth.profile)
  return response.data
}

type updateProfileType = (_: IUpdateProfileReqDto) => Promise<IUserDto>
export const updateProfileService: updateProfileType = async (body) => {
  const client = getAxiosClient()
  const response = await client.patch(urls.auth.updateProfile, body)
  return response.data
}
