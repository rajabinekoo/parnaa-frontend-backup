import { AuthSidePic } from '@/components/atoms/auth-side-pic'

export default function AuthLayout({ children }: Readonly<IChildren>) {
  return (
    <main className="flex flex-wrap container mx-auto max-w-[1440px] justify-center items-center my-8 md:my-16 px-4 md:px-8">
      <aside className="block max-w-[500px] md:hidden w-full mb-10">
        <AuthSidePic className="w-full rounded-xl overflow-hidden" />
      </aside>
      <section className="flex flex-col w-full sm:w-10/12 md:w-7/12 lg:w-6/12 2xl:pl-20 md:pl-8">
        {children}
      </section>
      <aside className="hidden md:block md:w-5/12 lg:w-6/12">
        <AuthSidePic className="w-full rounded-xl overflow-hidden" />
      </aside>
    </main>
  )
}
