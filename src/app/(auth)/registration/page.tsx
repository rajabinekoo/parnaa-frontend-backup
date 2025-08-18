import Link from 'next/link'
import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { Input } from '@/components/molecules/input'
import { Button } from '@/components/molecules/button'
import { Checkbox } from '@/components/molecules/checkbox'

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

const RegistrationPage: React.FC = () => {
  return (
    <>
      <h2 className="font-bold text-xl text-center">به پرنا خوش آمدید</h2>
      <p className="text-xl text-center text-gray-500 text-small mt-3 font-medium">
        بدنت را بشناس، سلامتت را در دست بگیر
      </p>
      <form className="mt-10 space-y-6">
        <Input label="ایمیل" placeholder="ایمیل خود را وارد کنید" />
        <Input label="رمز عبور" placeholder="رمز عبور خود را وارد کنید" />
        <Input
          label="تکرار رمز عبور"
          placeholder="رمز عبور خود را مجدد وارد کنید"
        />
        <div className="flex flex-nowrap gap-3 items-center justify-start">
          <Checkbox
            inputClassName="w-[20px] h-[20px] flex justify-center items-center"
            svgClassName="pr-1 w-[17px] h-[17px]"
            wrapperClassName="mb-1"
          />
          <p className="text-gray-500 text-xs md:text-small">
            من با شرایط استفاده و سیاست حفظ حریم خصوصی موافقم
          </p>
        </div>
        <div className="space-y-3">
          <Button className="font-semibold w-full py-3">ثبت نام</Button>
          <div className="flex flex-nowrap justify-center items-center text-small gap-2">
            <p>حساب کاربری دارید؟ </p>
            <Link href="/login">
              <p className="text-primary-600">وارد شوید</p>
            </Link>
          </div>
        </div>
      </form>
    </>
  )
}

export default RegistrationPage
