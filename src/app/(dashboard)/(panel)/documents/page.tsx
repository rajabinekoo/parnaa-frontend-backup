import type { Metadata } from 'next'

import { appConfig } from '@/utils/configs'
import { ModalProvider } from '@/providers/modal.provider'
import { DocumentUploader } from '@/components/organisms/documents/upload-file-modal'
import { DocumentsList } from '@/components/organisms/documents/documents-list'

const title = `${appConfig.EnName} Documents Management | ${appConfig.FaName} مدیریت اسناد و مدارک پزشکی (پنل کاربری) `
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
      <div className="w-full flex justify-end">
        <ModalProvider>
          <DocumentUploader />
        </ModalProvider>
      </div>
      <DocumentsList />
    </section>
  )
}

export default DocumentsManagementPage
