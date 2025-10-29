'use client'

import { createContext, useState } from 'react'

interface IHealthStatusContext {
  loading: boolean
  lastFile?: IFile
  setLastFile: (_: IFile) => void
}

export const HealthStatusContext = createContext<IHealthStatusContext>({
  loading: true,
  lastFile: undefined,
  setLastFile: () => undefined,
})

export const HealthStatusProvider: React.FC<IChildren> = ({ children }) => {
  const [loading, setLoading] = useState<boolean>(true)
  const [lastFile, setLastFile] = useState<IFile | undefined>(undefined)

  const lastFileSetting = (file: IFile) => {
    setLoading(false)
    setLastFile(file)
  }

  return (
    <HealthStatusContext.Provider
      value={{
        loading,
        lastFile,
        setLastFile: lastFileSetting,
      }}
    >
      {children}
    </HealthStatusContext.Provider>
  )
}
