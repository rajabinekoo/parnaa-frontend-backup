import Link from 'next/link'
import Image from 'next/image'

export default async function ChatPage({ params }: IPageProps<ILangParam>) {
  const { lang } = await params

  return (
    <div className="flex flex-col w-full h-[calc(100vh-72px)] items-center justify-center gap-3">
      <div className="max-w-[600px] w-full aspect-square relative">
        <Image src="/comming-soon.png" fill alt="" />
      </div>
      <p className="font-bold sm:text-xl text-lg">
        {lang === 'fa' ? 'به زودی در دسترس قرار خواهد گرفت' : 'Coming Soon'}
      </p>
      <Link href="/panel" className="text-primary-700 hover:underline">
        {lang === 'fa' ? 'بازگشت به پنل کاربری' : 'Return to User Panel'}
      </Link>
    </div>
  )
}
