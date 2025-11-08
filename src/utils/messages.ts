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
  fa: {
    code: (l: string) => `کد یکبار مصرف باید ${l} کاراکتر باشد`,
  },
  en: {
    code: (l: string) => `One-time code must be ${l} characters`,
  },
}

export const backendMessages = {
  fa: {
    internalServerError: 'خطای سرور، به مدیر سامانه اطلاع دهید',
  },
  en: {
    internalServerError: 'Server error, please notify the system administrator',
  },
}

export const systemMessages = {
  fa: {
    404: 'پیدا نشد',
    500: backendMessages.fa.internalServerError,
  } as Record<number, string>,
  en: {
    404: 'Not Found',
    500: backendMessages.en.internalServerError,
  } as Record<number, string>,
}
