import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { DocumentsManagement } from '@/components/organisms/documents/documents-management'

const title = `${appConfig.EnName} Documents Management | ${appConfig.FaName} مدیریت اسناد و مدارک پزشکی `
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

const DocumentsManagementPage: React.FC = () => {
  return (
    <main className="mx-auto container w-full max-w-[900px] h-[calc(100vh-72px)] pt-30 pb-10 px-3 md:px-2">
      <DocumentsManagement />
    </main>
  )
}

export default DocumentsManagementPage
