export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 border-t border-zinc-800 shrink-0">
      <div className="max-w-2xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">

        <span className="font-serif-regular text-zinc-100 text-sm tracking-wide">
          murmr
        </span>

        <nav className="flex gap-6 text-xs">
          <a href="/about" className="hover:text-zinc-100 transition-colors">About</a>
          <a href="/privacy" className="hover:text-zinc-100 transition-colors">Privacy</a>
          <a href="/terms" className="hover:text-zinc-100 transition-colors">Terms</a>
        </nav>

        <span className="text-xs">
          © {new Date().getFullYear()} Murmr. All rights reserved.
        </span>

      </div>
    </footer>
  )
}
