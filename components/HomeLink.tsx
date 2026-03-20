'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function HomeLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const pathname = usePathname()

  function handleClick(e: React.MouseEvent) {
    if (pathname === '/') {
      e.preventDefault()
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Link href="/" className={className} onClick={handleClick}>
      {children}
    </Link>
  )
}
