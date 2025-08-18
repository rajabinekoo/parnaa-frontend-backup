import Link from 'next/link'
import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { Input } from '@/components/molecules/input'
import { Button } from '@/components/molecules/button'

const title = `${appConfig.EnName} Registration | ${appConfig.FaName}ثبت نام `
const description = `${appConfig.Description} Registration | ${appConfig.Description}ثبت نام `
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    appConfig.EnName,
    appConfig.FaName,
    appConfig.Description,
    'Register',
    'ثبت نام',
  ],
  openGraph: {
    title,
    description,
    url: appConfig.Url + '/registration',
    locale: 'fa_IR',
    type: 'website',
  },
}

const LoginPage: React.FC = () => {
  return (
    <>
      <h2 className="font-bold text-xl text-center">خوش برگشتی!</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3 font-medium">
        وارد شوید تا جدیدترین تحلیل‌های سلامت خود را ببینید
      </p>
      <form className="mt-10 space-y-6">
        <Input label="ایمیل" placeholder="ایمیل خود را وارد کنید" />
        <div className="space-y-1.5">
          <Input label="رمز عبور" placeholder="رمز عبور خود را وارد کنید" />
          <p className="text-primary-600 text-small">
            رمز عبور خود را فراموش کرده اید؟
          </p>
        </div>
        <div className="space-y-3">
          <Button className="font-semibold w-full py-3">ورود</Button>
          <div className="flex flex-nowrap justify-center items-center text-small gap-2">
            <p>حساب کاربری ندارید؟ </p>
            <Link href="/registration">
              <p className="text-primary-600">ثبت نام کنید</p>
            </Link>
          </div>
        </div>
      </form>
    </>
  )
}

export default LoginPage
