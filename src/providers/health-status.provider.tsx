'use client'

import { createContext, useState } from 'react'

interface IHealthStatusContext {
  loading: boolean
  lastFile?: IFile
  filesCount?: number
  setLastFile: (_: IFile) => void
  setFilesCount: React.Dispatch<React.SetStateAction<number | undefined>>
}

export const HealthStatusContext = createContext<IHealthStatusContext>({
  loading: true,
  lastFile: undefined,
  filesCount: undefined,
  setLastFile: () => undefined,
  setFilesCount: () => undefined,
})

export const HealthStatusProvider: React.FC<IChildren> = ({ children }) => {
  const [loading, setLoading] = useState<boolean>(true)
  const [lastFile, setLastFile] = useState<IFile | undefined>(undefined)
  const [filesCount, setFilesCount] = useState<number | undefined>(undefined)

  const lastFileSetting = (file: IFile) => {
    setLoading(false)
    setLastFile(file)
  }

  return (
    <HealthStatusContext.Provider
      value={{
        loading,
        lastFile,
        filesCount,
        setFilesCount,
        setLastFile: lastFileSetting,
      }}
    >
      {children}
    </HealthStatusContext.Provider>
  )
}
