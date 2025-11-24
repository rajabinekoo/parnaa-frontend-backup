import { useEffect, useRef, useState } from 'react'

export const useScrollToBottom = (dependency: any) => {
  const bottomRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [dependency])

  return { ref: bottomRef, scrollToBottom }
}

export const useShowScrollToBottom = (bottomRef: React.RefObject<HTMLElement>, offset = 120) => {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!bottomRef.current) return
      const distanceFromBottom = document.body.scrollHeight - window.innerHeight - window.scrollY
      setShowButton(distanceFromBottom > offset)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [bottomRef, offset])

  return showButton
}