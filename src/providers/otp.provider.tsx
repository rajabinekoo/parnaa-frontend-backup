'use client'

import { useState, Dispatch, createContext, SetStateAction } from 'react'

type action = 'registration' | 'login' | string
interface IOtpContext {
  action: action
  mobile: string
  setMobile: Dispatch<SetStateAction<string>>
  setAction: Dispatch<SetStateAction<action>>
}

export const OtpContext = createContext<IOtpContext>({
  action: '',
  mobile: '',
  setMobile: () => undefined,
  setAction: () => undefined,
})

export const OtpProvider: React.FC<IChildren> = ({ children }) => {
  const [mobile, setMobile] = useState<string>('')
  const [action, setAction] = useState<action>('')

  return (
    <OtpContext.Provider value={{ mobile, setMobile, action, setAction }}>
      {children}
    </OtpContext.Provider>
  )
}
