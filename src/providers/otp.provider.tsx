'use client'

import { usePathname } from 'next/navigation'
import {
  useMemo,
  useState,
  Dispatch,
  createContext,
  SetStateAction,
} from 'react'

type action = 'registration' | 'login' | string
const actions: action[] = ['registration', 'login']
interface IOtpContext {
  action: action
  mobile: string
  setMobile: Dispatch<SetStateAction<string>>
}

export const OtpContext = createContext<IOtpContext>({
  action: '',
  mobile: '',
  setMobile: () => undefined,
})

export const OtpProvider: React.FC<IChildren> = ({ children }) => {
  const [mobile, setMobile] = useState<string>('')
  const pathname = usePathname()

  const action: action = useMemo(() => {
    const p = pathname.replace(/^\//g, '')
    if (actions.includes(p as action)) return p
    return '' as action
  }, [pathname])

  return (
    <OtpContext.Provider value={{ mobile, setMobile, action }}>
      {children}
    </OtpContext.Provider>
  )
}
