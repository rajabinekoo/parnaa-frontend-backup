import Image from 'next/image'

export const SecuritySection: React.FC = () => {
  return (
    <section>
      <div className="relative max-w-full w-full h-[300px] sm:h-[700px] sm:-mt-[120px] md:-mt-[120px] lg:-mt-[50px]">
        <Image
          src="/landing/wave.svg"
          alt="Background"
          fill
          className="object-fill lg:object-cover"
          priority
        />
      </div>
      <div className="-mt-[80px] sm:-mt-[200px] flex flex-col items-center justify-center px-3">
        <div className="relative w-[135px] h-[116px] sm:w-[175px] sm:h-[146px]">
          <Image
            src="/landing/security.png"
            alt="Background"
            fill
            className="object-cover"
            priority
            sizes='100%'
          />
        </div>
        <p className="font-bold text-lg sm:text-xl mt-7">
          امنیت اطلاعات شما، اولویت اول ماست.
        </p>
        <p className="max-w-[500px] text-center text-small font-medium text-gray-500 mt-5 leading-6">
          ما اهمیت حریم خصوصی شما را درک می‌کنیم. تمام داده‌های سلامتی شما با
          پیشرفته‌ترین پروتکل‌های امنیتی رمزنگاری شده و در دیتابیس به صورت
          کاملاً ناشناس ذخیره می‌شوند. هیچ‌کس، حتی تیم ما، به اطلاعات هویتی شما
          دسترسی نخواهد داشت. با خیال راحت، سلامتی خود را به ما بسپارید.
        </p>
      </div>
    </section>
  )
}
