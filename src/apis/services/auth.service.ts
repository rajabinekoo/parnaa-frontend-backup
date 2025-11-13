import { urls } from '@/apis/urls'
import { getAxiosClient } from '@/apis/axios.client'

type signupType = (_: IApiParams<ISignupReqDto>) => Promise<IUserDto>
export const signupService: signupType = async ({ params: body, lang }) => {
  const client = getAxiosClient(undefined, lang)
  const response = await client.post(urls.auth.signup, body)
  return response.data
}

type requestOtpType = (_: IApiParams<IRequestOtpDto>) => Promise<void>
export const requestOtpService: requestOtpType = async ({
  params: body,
  lang,
}) => {
  const client = getAxiosClient({ skipAuth: true }, lang)
  await client.post(urls.auth.requestOtp, body)
}

type verifyOtpType = (
  _: IApiParams<IVerifyOtpReqDto>
) => Promise<IVerifyOtpResDto>
export const verifyOtpService: verifyOtpType = async ({
  lang,
  params: body,
}) => {
  const client = getAxiosClient({ skipAuth: true }, lang)
  const response = await client.post(urls.auth.verifyOtp, body)
  return response.data
}

type getProfileType = (_: IApiParams) => Promise<IUserDto>
export const getProfileService: getProfileType = async ({ lang }) => {
  const client = getAxiosClient(undefined, lang)
  const response = await client.get(urls.auth.profile)
  return response.data
}

type updateProfileType = (
  _: IApiParams<IUpdateProfileReqDto>
) => Promise<IUserDto>
export const updateProfileService: updateProfileType = async ({
  params: body,
  lang,
}) => {
  const client = getAxiosClient(undefined, lang)
  const response = await client.patch(urls.auth.updateProfile, body)
  return response.data
}
