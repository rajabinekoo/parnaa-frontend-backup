import Image from 'next/image'

export const FeaturesSection: React.FC = () => {
  return (
    <div className="px-3 mt-30 container mx-auto max-w-[1200px]">
      <p className="font-bold text-xl">
        تمام آنچه برای یک زندگی سالم نیاز دارید
      </p>
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 mt-10">
        <div className="border border-gray-200 p-7 space-y-3 rounded-lg">
          <div className="relative w-[56px] h-[56px]">
            <Image
              src="/landing/bot.png"
              alt="Background"
              fill
              className="object-cover"
              priority
              sizes="100%"
            />
          </div>
          <p className="font-semibold text-lg">دستیار سلامت هوشمند</p>
          <p className="font-medium text-md text-gray-500">
            پاسخگویی ۲۴ ساعته به سوالات پزشکی شما بر اساس جدیدترین اطلاعات
          </p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-lg">
          <div className="relative w-[72px] h-[56px]">
            <Image
              src="/landing/analysis.png"
              alt="Background"
              fill
              className="object-cover"
              priority
              sizes="100%"
            />
          </div>
          <p className="font-semibold text-lg">تحلیل شخصی سازی شده</p>
          <p className="font-medium text-md text-gray-500 leading-8">
            دریافت توصیه‌های پزشکی و سلامتی بر اساس اطلاعات پروفایل و نتایج
            آزمایش‌های خودتان
          </p>
        </div>
        <div className="border border-gray-200 p-7 space-y-3 rounded-lg">
          <div className="relative w-[49px] h-[56px]">
            <Image
              src="/landing/documents.png"
              alt="Background"
              fill
              className="object-cover"
              priority
              sizes="100%"
            />
          </div>
          <p className="font-semibold text-lg">مدیریت یکپارچه مدارک پزشکی</p>
          <p className="font-medium text-md text-gray-500">
            تمام سوابق پزشکی و آزمایش‌های شما در یک مکان امن و همیشه در دسترس
          </p>
        </div>
      </section>
    </div>
  )
}
