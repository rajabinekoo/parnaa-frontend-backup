import Image from 'next/image'
import { Button } from '../button'
import Link from 'next/link'
import { twMerge } from 'tailwind-merge'

export const LandingBanner: React.FC = () => {
  return (
    <section className="px-2">
      <div className="relative w-full max-w-5xl mx-auto rounded-xl overflow-hidden aspect-banner-xs sm:aspect-banner-sm md:aspect-banner-lg">
        <Image
          src="/landing/banner.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={twMerge(
              'flex flex-col items-center justify-center',
              'bg-gray-600/10 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center'
            )}
          >
            <h2 className="text-white text-xl font-bold">
              سلامتی خود را هوشمندانه مدیریت کنید
            </h2>
            <p className="text-white/80 mt-3 max-w-[400px] font-semibold sm:font-medium text-small sm:text-md leading-7">
              با پرنا، نتایج آزمایش‌ های خود را به سادگی تحلیل کنید، پاسخ سوالات
              پزشکی خود را از دستیار هوشمند ما بگیرید و کنترل کامل سلامتی خود را
              در دست داشته باشید.
            </p>
            <div className="mt-5 text-small sm:text-md">
              <Link href="/documents">
                <Button>شروع مشاوره آزمایشگاهی</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
