export const appMessage = {
  fa: {
    auth: 'به سیستم وارد شدید',
    sentOtp: 'کد یکبار مصرف برای شما ارسال شد',
    logout: 'شما از حساب کاربری خود خارج شدید',
    profileUpdate: 'بروزرسانی اطلاعات شما با موفقیت انجام شد',
    expiration: 'نشست شما منقضی شده است لطفا مجدد وارد سامانه شوید',
  },
  en: {
    auth: 'You have successfully logged in',
    sentOtp: 'One-Time Password (OTP) has been sent to you',
    logout: 'You have successfully logged out',
    profileUpdate: 'Your profile information was updated successfully',
    expiration: 'Your session has expired. Please log in again',
  },
}

export const validationMessage = {
  code: (l: string) => `کد یکبار مصرف باید ${l} کاراکتر باشد`,
}

export const backendMessages = {
  internalServerError: 'خطای سرور، به مدیر سامانه اطلاع دهید',
}

export const systemMessages: Record<number, string> = {
  404: 'پیدا نشد',
  500: backendMessages.internalServerError,
}
