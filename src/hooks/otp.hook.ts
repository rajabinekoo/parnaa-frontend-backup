'use client'

import { useEffect, useState, useRef } from 'react'

export function useOtpTimer(initialSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const initTimer = () => {
    return setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  useEffect(() => {
    if (secondsLeft <= 0) return
    intervalRef.current = initTimer()
    return () => clearInterval(intervalRef.current!)
  }, [])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  const reset = (newSeconds: number = initialSeconds) => {
    clearInterval(intervalRef.current!)
    setSecondsLeft(newSeconds)
    intervalRef.current = initTimer()
  }

  return { minutes, seconds, secondsLeft, reset, isExpired: secondsLeft === 0 }
}
