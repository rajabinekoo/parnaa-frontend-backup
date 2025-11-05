import './globals.css'

import type { Metadata } from 'next'
import { twMerge } from 'tailwind-merge'
import { ToastContainer } from 'react-toastify'

import { appConfig } from '@/utils/configs'
import { iranSans, inter } from '@/utils/fonts'
import { getDictionary } from '@/get-dictionary'
import { directions, i18n } from '../../i18n-config'
import { Navbar } from '@/components/organisms/navbar'
import { ReduxProvider } from '@/providers/redux.provider'
import { UserInfoProvider } from '@/providers/user-info.provider'
import { DictionaryProvider } from '@/providers/dictionary.provider'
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

export default async function RootLayout(props: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await props.params
  const locale = lang as Locale
  const dictionary = await getDictionary(locale)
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
          lang === 'fa' ? iranSans.className : inter.className
        )}
      >
        <ReduxProvider>
          <TanstackQueryProvider>
            <UserInfoProvider>
              <DictionaryProvider
                locale={locale}
                dictionary={dictionary}
                direction={directions[locale]}
              >
                <Navbar />
                <ToastContainer
                  className={
                    lang === 'fa' ? iranSans.className : inter.className
                  }
                />
                {props.children}
              </DictionaryProvider>
            </UserInfoProvider>
          </TanstackQueryProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
