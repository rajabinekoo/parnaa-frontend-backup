import Link from 'next/link'
import { Button } from '../button'

export const MarketingSection: React.FC = () => {
  return (
    <div className="mx-auto max-w-[700px] w-full px-3 text-center mt-20">
      <p className="font-bold text-xl">
        آماده‌اید کنترل سلامتی‌تان را در دست بگیرید؟
      </p>
      <p className="text-gray-500 font-medium mt-5 leading-8">
        با پرنا ، همه ابزارها و اطلاعات لازم برای مدیریت هوشمند و آسان
        سلامتی‌تان را در اختیار دارید. همین حالا شروع کنید و قدم به سوی زندگی
        سالم‌تر و با آرامش بیشتر بردارید
      </p>
      <div className='mt-5'>
        <Link href="/login">
          <Button variant='ghost'>
            همین حالا بدون نیاز به ثبت نام دموی اپلیکیشن ما را تست کن
          </Button>
        </Link>
      </div>
    </div>
  )
}
