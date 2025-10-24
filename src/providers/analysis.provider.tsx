'use client'

import { createContext, useMemo, useState } from 'react'

interface IAnalysisContext {
  loading: boolean
  setLoading: (contentId: number, value: boolean) => void
}

export const AnalysisContext = createContext<IAnalysisContext>({
  loading: false,
  setLoading: () => undefined,
})

export const AnalysisProvider: React.FC<IChildren> = ({ children }) => {
  const [contentsLoading, setContentsLoading] = useState<
    Record<number, boolean>
  >({})

  const setLoading = (id: number, v: boolean) => {
    setContentsLoading((prev) => ({
      ...prev,
      [id]: v,
    }))
  }

  const loading = useMemo(() => {
    const values = Object.values(contentsLoading)
    if (!values.length) return true
    return Object.values(contentsLoading).every(Boolean)
  }, [contentsLoading])

  return (
    <AnalysisContext.Provider
      value={{
        loading,
        setLoading,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  )
}
