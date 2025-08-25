'use client'

import { createContext, Dispatch, SetStateAction, useState } from 'react'
import {
  userInfoStep1SchemaType,
  userInfoStep2SchemaType,
} from '@/utils/validations/user-info.validation'

interface IContext {
  stepIndex: number
  personal: userInfoStep1SchemaType
  setPersonal: Dispatch<SetStateAction<userInfoStep1SchemaType>>
  physical: userInfoStep2SchemaType
  setPhysical: Dispatch<SetStateAction<userInfoStep2SchemaType>>
}

export const UserInfoContext = createContext<IContext>({
  stepIndex: 1,
  personal: { birthday: 0, gender: '' },
  physical: { height: '', weight: '' },
  setPersonal: () => undefined,
  setPhysical: () => undefined,
})

interface IUserInfoProviderProps extends IChildren {
  stepIndex: number
}

export const UserInfoProvider: React.FC<IUserInfoProviderProps> = ({
  children,
  stepIndex,
}) => {
  const [personal, setPersonal] = useState<userInfoStep1SchemaType>({
    birthday: 0,
    gender: '',
  })
  const [physical, setPhysical] = useState<userInfoStep2SchemaType>({
    height: '',
    weight: '',
  })

  return (
    <UserInfoContext.Provider
      value={{ stepIndex, personal, setPersonal, physical, setPhysical }}
    >
      {children}
    </UserInfoContext.Provider>
  )
}
