import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col w-full h-[calc(100vh-72px)] items-center justify-center gap-3">
      <p className="font-bold text-3xl">404</p>
      <p className="font-bold sm:text-xl text-lg">صفحه مورد نظر یافت نشد</p>
      <Link href="/" className="text-primary-700 hover:underline">
        بازگشت به صفحه اصلی
      </Link>
    </div>
  )
}
