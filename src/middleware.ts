import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import Negotiator from 'negotiator'
import { match as matchLocale } from '@formatjs/intl-localematcher'

import { i18n } from './i18n-config'

function getLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value
  if (cookieLocale && i18n.locales.includes(cookieLocale as any)) {
    return cookieLocale
  }

  const negotiatorHeaders: Record<string, string> = {}
  request.headers.forEach((value, key) => (negotiatorHeaders[key] = value))

  const locales = Array.from(i18n.locales)
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales
  )

  return matchLocale(languages, locales, i18n.defaultLocale)
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    /\.(png|jpg|jpeg|svg|webp|gif|ico|css|js|json|txt|xml|woff2?)$/i.test(
      pathname
    )
  ) {
    return
  }

  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )

  if (pathnameIsMissingLocale) {
    const locale = getLocale(request)

    return NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`,
        request.url
      )
    )
  }
}

export const config = {
  matcher: ['/((?!api|_next/).*)'],
}
