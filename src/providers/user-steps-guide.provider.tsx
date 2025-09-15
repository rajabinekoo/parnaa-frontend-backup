'use client'

import { createContext, Dispatch, SetStateAction, useState } from 'react'
import {
  userInfoStep1SchemaType,
  userInfoStep2SchemaType,
} from '@/utils/validations/user-guide.validation'

interface IUserStepsContext {
  stepIndex: number
  personal: userInfoStep1SchemaType
  setPersonal: Dispatch<SetStateAction<userInfoStep1SchemaType>>
  physical: userInfoStep2SchemaType
  setPhysical: Dispatch<SetStateAction<userInfoStep2SchemaType>>
}

export const UserStepsContext = createContext<IUserStepsContext>({
  stepIndex: 1,
  personal: { birthday: 0, gender: '' },
  physical: { height: '', weight: '' },
  setPersonal: () => undefined,
  setPhysical: () => undefined,
})

interface IUserStepsProviderProps extends IChildren {
  stepIndex: number
}

export const UserStepsProvider: React.FC<IUserStepsProviderProps> = ({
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
    <UserStepsContext.Provider
      value={{ stepIndex, personal, setPersonal, physical, setPhysical }}
    >
      {children}
    </UserStepsContext.Provider>
  )
}
