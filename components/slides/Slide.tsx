'use client'

import { useRef, useEffect } from 'react'

interface SlideProps {
  children: React.ReactNode
  id?: string
  className?: string
  overflowing?: boolean
}

export default function Slide({ children, id, className = '', overflowing = false }: SlideProps) {
  const slideRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = slideRef.current
    if (!el || !overflowing) return

    let wasVisible = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only reset when transitioning into view, not while already on the slide
        if (entry.isIntersecting && !wasVisible) {
          el.scrollTop = 0
        }
        wasVisible = entry.isIntersecting
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [overflowing])

  return (
    <div
      ref={slideRef}
      id={id}
      className={`w-full sm:h-screen sm:w-screen sm:snap-start flex flex-col items-center ${
        overflowing ? 'sm:justify-start sm:overflow-y-auto' : 'justify-center'
      } ${className}`}
    >
      {children}
    </div>
  )
}
