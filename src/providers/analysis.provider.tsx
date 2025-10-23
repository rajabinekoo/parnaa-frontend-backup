'use client'

import { createContext, useEffect, useState } from 'react'

interface IAnalysisContext {
  loading: boolean
  setLoading: (contentId: number, value: boolean) => void
}

export const AnalysisContext = createContext<IAnalysisContext>({
  loading: false,
  setLoading: () => undefined,
})

interface IAnalysisProviderProps extends IChildren {
  initIds: number[]
}

export const AnalysisProvider: React.FC<IAnalysisProviderProps> = ({
  children,
  initIds = [],
}) => {
  const [contentsLoading, setContentsLoading] = useState<
    Record<number, boolean>
  >({})

  const setLoading = (id: number, v: boolean) => {
    setContentsLoading((prev) => ({
      ...prev,
      [id]: v,
    }))
  }

  useEffect(() => {
    if (initIds.length) {
      setContentsLoading((prev) => {
        const cp = { ...prev }
        for (const id of initIds) cp[id] = false
        return cp
      })
    }
  }, [initIds])

  return (
    <AnalysisContext.Provider
      value={{
        loading: Object.values(contentsLoading).every(Boolean),
        setLoading,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  )
}
