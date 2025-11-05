import './globals.css'

import type { Metadata } from 'next'
import { twMerge } from 'tailwind-merge'
import { ToastContainer } from 'react-toastify'
import { directions, i18n } from '../../i18n-config'

import { iranSans } from '@/utils/fonts'
import { appConfig } from '@/utils/configs'
import { Navbar } from '@/components/organisms/navbar'
import { ReduxProvider } from '@/providers/redux.provider'
import { UserInfoProvider } from '@/providers/user-info.provider'
import { TanstackQueryProvider } from '@/providers/tanstack-query-provider'

const title = `${appConfig.EnName} | ${appConfig.FaName}`
export const metadata: Metadata = {
  title,
  description: appConfig.Description,
  applicationName: title,
  keywords: [appConfig.EnName, appConfig.FaName, appConfig.Description],
  openGraph: {
    title,
    description: appConfig.Description,
    url: appConfig.Url,
    siteName: title,
    locale: 'fa_IR',
    type: 'website',
  },
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<IChildren & IPageProps<ILangParam>>) {
  const { lang } = await params
  return (
    <html
      lang={lang}
      dir={directions[lang]}
      data-theme="light"
      suppressHydrationWarning={true}
    >
      <body
        className={twMerge(
          'bg-gray-50 text-gray-800 antialiased text-md',
          iranSans.variable
        )}
      >
        <ReduxProvider>
          <TanstackQueryProvider>
            <UserInfoProvider>
              <Navbar />
              <ToastContainer className={iranSans.className} />
              {children}
            </UserInfoProvider>
          </TanstackQueryProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
