import { toast } from 'react-toastify'
import { iranSans } from '@/utils/fonts'

type toastType = 'success' | 'error'
export const appToast = (t: toastType, msg: string) => {
  toast[t]?.(msg, { className: iranSans.className })
}
