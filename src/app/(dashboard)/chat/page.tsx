import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { Prompt } from '@/components/organisms/forms/prompt'

const title = `${appConfig.EnName} Medical Consultation Chat | ${appConfig.FaName} چت مشاوره پزشکی `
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

const ChatPage: React.FC = () => {
  return (
    <main className="mx-auto container w-full max-w-[900px] h-[calc(100vh-72px)] flex flex-col items-center justify-center px-3 md:px-2">
      <section className="text-center space-y-4">
        <p className="sm:text-lg md:text-xl font-semibold md:font-bold">
          سلام فلانی، چجوری میتونم کمکت کنم؟
        </p>
        <p className="text-small sm:text-md md:text-lg md:font-medium text-gray-600">
          سوالات خود را همینجا بپرسید. همچنین میتوانید با انتخاب یکی از گزینه
          های زیر سریع تر به پاسخ مورد نظر خود برسید.
        </p>
      </section>
      <Prompt />
    </main>
  )
}

export default ChatPage
