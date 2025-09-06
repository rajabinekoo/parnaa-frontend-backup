export const apiUrl = 'http://api.parnaa.com'

export const urls = {
  auth: {
    profile: `${apiUrl}/identity/me`,
    signup: `${apiUrl}/identity/sign-up`,
    verifyOtp: `${apiUrl}/identity/verify-otp`,
    requestOtp: `${apiUrl}/identity/request-otp`,
    updateProfile: `${apiUrl}/identity/update-profile`,
  },
}
