import type { Metadata } from 'next'
import { appConfig } from '@/utils/configs'
import { Button } from '@/components/molecules/button'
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
    <section className="mt-10 space-y-5">
      <div className='w-full flex justify-end'>
        <Button variant='ghost'>بارگذاری فایل</Button>
      </div>
      <DocumentsManagement />
    </section>
  )
}

export default DocumentsManagementPage
