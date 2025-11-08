import { Suspense } from 'react'
import type { Metadata } from 'next'

import { appConfig } from '@/utils/configs'
import { getDictionary } from '@/get-dictionary'
import { ModalProvider } from '@/providers/modal.provider'
import { HealthStatusProvider } from '@/providers/health-status.provider'
import { DashboardGreeting } from '@/components/atoms/dashboard-greeting'
import { PanelStatistics } from '@/components/organisms/panel/statistics'
import { DocumentsList } from '@/components/organisms/documents/documents-list'
import { DocumentUploader } from '@/components/organisms/documents/upload-file-modal'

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
    type: 'website',
  },
}

const DocumentsManagementPage: React.FC<IPageProps<ILangParam>> = async ({
  params,
}) => {
  const { lang } = await params
  const dictionary = await getDictionary(lang)

  return (
    <main className="container mx-auto my-10 max-w-[1100px] px-3 pt-14">
      <HealthStatusProvider>
        <DashboardGreeting />
        <div className="mt-7">
          <PanelStatistics />
        </div>
        <div className="mt-10 space-y-5 w-full">
          <div className="flex justify-between w-full items-center">
            <h1 className="text-md sm:text-lg font-semibold">
              {dictionary.panel.documents.title}
            </h1>
            <div>
              <ModalProvider>
                <DocumentUploader />
              </ModalProvider>
            </div>
          </div>
          <Suspense>
            <DocumentsList />
          </Suspense>
        </div>
      </HealthStatusProvider>
    </main>
  )
}

export default DocumentsManagementPage
