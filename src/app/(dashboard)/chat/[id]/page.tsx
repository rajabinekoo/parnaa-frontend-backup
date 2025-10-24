import Link from 'next/link'
import Image from 'next/image'

export default function ChatPage() {
  return (
    <div className="flex flex-col w-full h-[calc(100vh-72px)] items-center justify-center gap-3">
      <div className='max-w-[600px] w-full aspect-square relative'>
        <Image src="/comming-soon.png" fill alt='' />
      </div>
      <p className="font-bold sm:text-xl text-lg">به زودی در دسترس قرار خواهد گرفت</p>
      <Link href="/documents" className="text-primary-700 hover:underline">
        بازگشت به پنل کاربری
      </Link>
    </div>
  )
}
