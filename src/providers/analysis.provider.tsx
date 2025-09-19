'use client'

import { createContext, useState } from 'react'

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

  const setLoading: (contentId: number, value: boolean) => void = (id, v) => {
    const cp = { ...contentsLoading }
    cp[id] = v
    setContentsLoading(cp)
  }

  return (
    <AnalysisContext.Provider
      value={{
        loading: Object.values(contentsLoading).some(Boolean),
        setLoading,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  )
}
