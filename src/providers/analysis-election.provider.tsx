'use client'

import { createContext, useEffect, useState } from 'react'

interface IAnalysisElectionContextProps {
  winner: number
  loading: boolean
  request: (_: number) => void
}

export const AnalysisElectionContext =
  createContext<IAnalysisElectionContextProps>({
    winner: 0,
    loading: true,
    request: () => undefined,
  })

interface IAnalysisElectionProviderProps extends IChildren {
  candidates: number
}

export const AnalysisElectionProvider: React.FC<
  IAnalysisElectionProviderProps
> = ({ candidates, children }) => {
  const [reqs, setReqs] = useState<number>(0)
  const [winner, setWinner] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(true)

  const request = (candidate: number) => {
    if (candidate > winner) setWinner(() => candidate)
    setReqs((prev) => prev + 1)
  }

  useEffect(() => {
    setLoading(reqs !== candidates)
  }, [reqs])

  return (
    <AnalysisElectionContext.Provider value={{ loading, request, winner }}>
      {children}
    </AnalysisElectionContext.Provider>
  )
}
