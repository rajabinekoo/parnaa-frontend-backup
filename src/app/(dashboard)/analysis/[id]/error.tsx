'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function Error({
  error,
}: {
  error: Error & { digest?: string }
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col w-full h-[calc(100vh-72px)] items-center justify-center gap-3">
      <p className="font-bold text-3xl">500</p>
      <div className="flex flex-nowrap line-clamp-1 items-center gap-2">
        <p>خطایی پیش آمده است لطفا به ادمین سایت اطلاع دهید</p>
      </div>
      <Link href="/documents" className="text-primary-700 hover:underline">
        بازگشت به پروفایل
      </Link>
    </div>
  )
}
