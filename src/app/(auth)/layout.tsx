import { twMerge } from 'tailwind-merge'
import { OtpProvider } from '@/providers/otp.provider'
import { AuthSvg1 } from '@/components/atoms/auth-svg-1'
import { AuthSvg2 } from '@/components/atoms/auth-svg-2'

export default function AuthLayout({ children }: Readonly<IChildren>) {
  return (
    <main
      className={twMerge(
        'flex w-screen h-[calc(100vh-72px)] overflow-x-hidden overflow-y-auto',
        'bg-primary-100 justify-center items-center mt-[72px]'
      )}
    >
      <section
        className={twMerge(
          'flex flex-nowrap container w-full py-5 px-2 sm:px-4 md:px-8',
          'justify-center w-full py-10'
        )}
      >
        <div className="relative w-full max-w-[600px] overflow-visible">
          <AuthSvg1
            className={twMerge(
              'absolute lg:left-[-230px] lg:top-[-200px]',
              'left-[-120px] top-[-250px] md:left-[-200px] md:top-[-220px]'
            )}
          />
          <AuthSvg2
            className={twMerge(
              'absolute lg:right-[-250px] lg:bottom-[-210px]',
              'md:right-[-220px] md:bottom-[-230px] right-[-210px] bottom-[-250px]'
            )}
          />
          <div className="bg-white/60 rounded-2xl shadow-lg backdrop-blur-md px-4 py-8 md:px-12 md:py-10">
            <OtpProvider>{children}</OtpProvider>
          </div>
        </div>
      </section>
    </main>
  )
}
