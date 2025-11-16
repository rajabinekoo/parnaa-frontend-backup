import { i18n } from '@/i18n-config'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { locale } = await req.json()

  if (!i18n.locales.includes(locale)) {
    return NextResponse.json({ error: 'Invalid locale' }, { status: 400 })
  }

  const res = NextResponse.json({ success: true })
  
  res.cookies.set('NEXT_LOCALE', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // 1 year
    httpOnly: false,
    sameSite: 'lax',
    secure: process.env.NEXT_PUBLIC_MODE === 'production',
  })

  return res
}
