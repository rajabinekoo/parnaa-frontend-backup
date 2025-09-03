export const appMessage = {
  auth: 'به سیستم وارد شدید',
  sentOtp: 'کد یکبار مصرف برای شما ارسال شد',
  logout: 'شما از حساب کاربری خود خارج شدید',
  profileUpdate: 'بروزرسانی اطلاعات شما با موفقیت انجام شد',
  expiration: 'نشست شما منقضی شده است لطفا مجدد وارد سامانه شوید',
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
