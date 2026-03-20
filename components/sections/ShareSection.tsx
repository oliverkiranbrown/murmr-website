'use client'

import { useEffect, useState } from 'react'

const SHARE_TEXT = 'Check out Murmr — social media that actually wants to get you off your phone.'

function ShareButton({
  onClick,
  href,
  children,
  active,
}: {
  onClick?: () => void
  href?: string
  children: React.ReactNode
  active?: boolean
}) {
  const base =
    'flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-mono-regular transition-all duration-150 cursor-pointer'
  const idle = 'border-zinc-200 text-zinc-600 hover:bg-soft-peach-100 hover:border-soft-peach-300 bg-transparent'
  const activated = 'border-soft-peach-400 text-soft-peach-700 bg-soft-peach-50'

  const className = `${base} ${active ? activated : idle}`

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  )
}

export default function ShareSection() {
  const [siteUrl, setSiteUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [instagramMsg, setInstagramMsg] = useState(false)

  useEffect(() => {
    setSiteUrl(window.location.origin)
  }, [])

  function copyLink() {
    navigator.clipboard.writeText(siteUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  async function shareNative(fallback: () => void) {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Murmr', text: SHARE_TEXT, url: siteUrl })
        return
      } catch {
        // user cancelled or share failed — run fallback
      }
    }
    fallback()
  }

  function shareInstagram() {
    shareNative(() => {
      navigator.clipboard.writeText(siteUrl).then(() => {
        setInstagramMsg(true)
        setTimeout(() => setInstagramMsg(false), 3500)
      })
    })
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(SHARE_TEXT + ' ' + siteUrl)}`

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4 mt-6 pt-6 border-t border-zinc-200">

      <p className="text-xs font-mono-regular text-zinc-400 tracking-widest uppercase">
        Share murmr
      </p>

      <div className="flex flex-wrap gap-2 justify-center w-full">

        <ShareButton onClick={copyLink} active={copied}>
          <span>{copied ? '✓' : '⎘'}</span>
          <span>{copied ? 'Copied!' : 'Copy link'}</span>
        </ShareButton>

        <ShareButton href={whatsappUrl}>
          <span>💬</span>
          <span>WhatsApp</span>
        </ShareButton>

        <ShareButton onClick={shareInstagram} active={instagramMsg}>
          <span>📸</span>
          <span>{instagramMsg ? 'Link copied!' : 'Instagram'}</span>
        </ShareButton>

      </div>

      {instagramMsg && (
        <p className="text-xs text-zinc-500 font-mono-regular text-center">
          Link copied — paste it into your Instagram story or DMs.
        </p>
      )}

    </div>
  )
}
