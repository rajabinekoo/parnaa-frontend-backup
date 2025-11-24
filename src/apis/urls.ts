export const urls = {
  auth: {
    profile: '/identity/me',
    signup: '/identity/sign-up',
    verifyOtp: '/identity/verify-otp',
    requestOtp: '/identity/request-otp',
    updateProfile: '/identity/update-profile',
  },
  files: {
    list: '/files/files-list',
    upload: '/files/upload',
    status: '/files/last-status',
  },
  analysis: {
    details: 'lab-test-analysis/analyze-detail',
    abnormalities: 'lab-test-analysis/abnormalities',
  },
  chat: {
    prompt: '/pdf_chat',
    history: '/start_pdf_chat',
    refresh: '/refresh_conversation',
  },
}
