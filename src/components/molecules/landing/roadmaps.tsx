import Image from 'next/image'

export const Roadmap1: React.FC = () => {
  return (
    <section className="flex flex-wrap-reverse lg:flex-nowrap items-center justify-center lg:justify-between gap-x-5 gap-y-10">
      <div className="max-w-[520px]">
        <p className="font-semibold mb-5">گام اول: پروفایل خود را بسازید</p>
        <p className="font-light leading-6 text-gray-600 text-justify">
          برای آغاز استفاده از پرنا، کافی است پروفایل خود را ایجاد نمایید.
          فرایند ثبت‌نام بسیار ساده و ایمن است؛ تنها کافی است شماره تلفن همراه
          یا ایمیل خود را وارد کنید تا یک کد یک‌بارمصرف (OTP) برایتان ارسال شود.
          با وارد کردن این کد، حساب کاربری شما فعال خواهد شد و سپس می‌توانید
          پروفایل خود را کامل نمایید تا تجربه‌ای شخصی‌سازی‌شده و مطمئن در پرنا
          داشته باشید.
        </p>
      </div>
      <div className="relative max-w-full w-[457px] h-[337px]">
        <Image
          src="/landing/roadmap1.svg"
          alt="Background"
          fill
          className="object-fill lg:object-cover"
          priority
        />
      </div>
    </section>
  )
}

export const Roadmap2: React.FC = () => {
  return (
    <section className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-5 gap-y-10">
      <div className="relative max-w-full w-[449px] h-[301px]">
        <Image
          src="/landing/roadmap2.svg"
          alt="Background"
          fill
          className="object-fill lg:object-cover"
          priority
        />
      </div>
      <div className="max-w-[520px]">
        <p className="font-semibold mb-5">
          گام دوم: مدارک خود را آپلود و مدیریت کنید
        </p>
        <p className="font-light leading-6 text-gray-600 text-justify">
          در این مرحله لازم است آزمایش‌های خود را بارگذاری نمایید. شما امکان
          دارید یک یا چند فایل را به‌سادگی آپلود کنید تا سامانه بتواند آن‌ها را
          تحلیل کرده و نتایج اختصاصی در اختیارتان قرار دهد. علاوه بر مشاهده
          تحلیل، پرنا این امکان را نیز فراهم می‌کند که تمامی مدارک پزشکی خود را
          در یک فضای امن مدیریت نمایید؛ به این ترتیب هر زمان که بخواهید، دسترسی
          سریع و منظم به سوابق خود خواهید داشت.
        </p>
      </div>
    </section>
  )
}

export const Roadmap3: React.FC = () => {
  return (
    <section className="flex flex-wrap-reverse lg:flex-nowrap items-center justify-center lg:justify-between gap-x-5 gap-y-5 sm:gap-y-10">
      <div className="max-w-[520px]">
        <p className="font-semibold mb-5">
          گام سوم: مشاوره و گفتگو را شروع کنید
        </p>
        <p className="font-light leading-6 text-gray-600 text-justify">
          در گام پایانی، شما می‌توانید مشاوره و گفت‌وگو را آغاز نمایید. ابتدا یک
          تحلیل کلی از وضعیت سلامتتان دریافت می‌کنید و سپس امکان مشاهده جزئیات
          دقیق‌تر درباره نوع رژیم غذایی، برنامه ورزشی و سایر توصیه‌های مرتبط
          برایتان فراهم می‌شود. همچنین می‌توانید در صورت تمایل، پیشنهاد پزشک
          متخصص دریافت کنید و در نهایت از طریق گفت‌وگو و چت، پرسش‌های خود را
          مطرح کرده و پاسخ مناسب را دریافت نمایید.
        </p>
      </div>
      <div className="relative max-w-full w-[545px] h-[337px]">
        <Image
          src="/landing/roadmap3.svg"
          alt="Background"
          fill
          className="object-fill lg:object-cover"
          priority
        />
      </div>
    </section>
  )
}
