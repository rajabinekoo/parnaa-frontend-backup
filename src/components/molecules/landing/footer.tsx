'use client'

import { AppLogo } from '@/components/atoms/app-logo'
import Link from 'next/link'

export const Footer: React.FC = () => {
  const persianYear = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
  }).format(new Date())

  return (
    <footer className="bg-gray-100 w-full mt-20">
      <section className="w-full pb-5 pt-10 flex flex-col sm:flex-row justify-start px-3 container mx-auto max-w-[1200px] items-center">
        <div className="flex sm:hidden flex-col items-center justify-center gap-3 w-[250px] mb-10">
          <AppLogo className="w-[180px] h-[172px]" />
          <p className="font-semibold">پردازش نتایج ازمایشگاهی (پرنا)</p>
        </div>
        <div className="flex">
          <div className="space-y-4">
            <p className="font-semibold mb-7">دسترسی سریع</p>
            <p>بلاگ ها</p>
            <p>درباره ها</p>
            <Link href="/login" className="hover:underline">
              <p>ورود به اپلیکیشن</p>
            </Link>
          </div>
          <div className="space-y-4 mr-5 sm:mr-10 md:mr-20">
            <p className="font-semibold mb-7">پشتیبانی</p>
            <p>تماس با ما</p>
            <p>سوالات متداول</p>
            <p>قوانین و مقررات و حریم خصوصی</p>
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-center justify-center gap-3 w-[250px] mr-auto">
          <AppLogo className="w-[180px] h-[172px]" />
          <p className="font-semibold">پردازش نتایج ازمایشگاهی (پرنا)</p>
        </div>
      </section>
      <hr className="border-gray-200" />
      <section className="text-xs sm:text-small text-center overflow-x-auto overflow-y-hidden text-nowrap whitespace-nowrap text-gray-500 py-4 px-3">
        © {persianYear} - تمام حقوق برای{' '}
        <span className="font-semibold px-1.5">
          سامانه پردازش نتایج آزمایشگاهی (پرنا)
        </span>{' '}
        محفوظ است.
      </section>
    </footer>
  )
}
