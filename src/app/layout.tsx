import type { Metadata } from 'next'
import { classes } from '@/utils/tools'
import { iranSans } from '@/utils/fonts'
import { appConfig } from '@/utils/configs'
import { Navbar } from '@/components/organisms/navbar'
import './globals.css'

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning={true}>
      <body
        className={classes(
          'bg-gray-50 text-gray-800 antialiased text-md',
          iranSans.variable
        )}
      >
        <Navbar />
        {children}
      </body>
    </html>
  )
}
