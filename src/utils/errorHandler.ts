import { AxiosError } from 'axios'
import { appToast } from '@/utils/toast'
import { deleteSession } from '@/utils/tools/session'
import { useDictionary } from '@/hooks/use-dictionary'
import { appMessage, systemMessages } from './messages'

export const useErrorHandler = () => {
  const { locale } = useDictionary()

  const extractAxiosError = (error: unknown) => {
    if (error instanceof AxiosError) {
      const status = !!error.response?.status
        ? Number(error.response?.status)
        : undefined
      if (status === 401) {
        deleteSession()
        appToast('error', appMessage[locale].expiration)
        window.location.href = '/login'
      }
      if (typeof error.response?.data.message === 'string') {
        return appToast('error', error.response?.data.message)
      }
      if (!!status && status < 500) {
        return appToast(
          'error',
          systemMessages[locale][Number(error.response?.status)]
        )
      }
      if (!!status && status >= 500) {
        return appToast('error', systemMessages[locale][500])
      }
      return
    }
    console.log('--------------')
    console.error(error)
    appToast('error', systemMessages[locale][500])
  }

  return { extractAxiosError }
}
