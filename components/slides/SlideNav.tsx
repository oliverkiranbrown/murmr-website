'use client'

import { useEffect, useRef, useState } from 'react'

interface SlideNavItem {
  id: string
  label: string
}

export default function SlideNav({ slides }: { slides: SlideNavItem[] }) {
  const [activeId, setActiveId] = useState(slides[0]?.id ?? '')
  const autoTriggeredRef = useRef(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    slides.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id)
        },
        { threshold: 0.3 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [slides])

  const activeIndex = Math.max(0, slides.findIndex(s => s.id === activeId))
  const progress = slides.length > 1 ? (activeIndex / (slides.length - 1)) * 100 : 0

  // Auto-trigger signup modal at 60% scroll (once per session)
  useEffect(() => {
    const threshold = Math.floor(slides.length * 0.6)
    if (!autoTriggeredRef.current && activeIndex >= threshold) {
      autoTriggeredRef.current = true
      // Small delay so the modal doesn't pop up mid-snap animation
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('open-signup-auto'))
      }, 600)
    }
  }, [activeIndex, slides.length])

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-zinc-200/50">
        <div
          className="h-full bg-soft-peach-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Dot nav — wrapped in a frosted-glass pill so it never overlaps content */}
      <nav className="fixed right-3 sm:right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3
                      bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md
                      rounded-full px-2 py-3 shadow-sm border border-white/50 dark:border-zinc-700/50">
        {slides.map(({ id, label }) => (
          <div key={id} className="group relative flex items-center justify-end">
            {/* Tooltip */}
            <span className="absolute right-6 pointer-events-none whitespace-nowrap rounded-md bg-zinc-800 text-zinc-100 text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              {label}
            </span>
            <button
              aria-label={`Go to ${label}`}
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
              className={`w-2 h-2 rounded-full border border-zinc-400 transition-all duration-200 ${
                activeId === id
                  ? 'bg-zinc-700 dark:bg-zinc-300 scale-125'
                  : 'bg-transparent hover:bg-zinc-300'
              }`}
            />
          </div>
        ))}
      </nav>
    </>
  )
}
