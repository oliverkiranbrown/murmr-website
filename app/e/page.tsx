'use client'

import SignupModal from '@/components/SignupModal'

export default function EventTeachPage() {
  return (
    <>
      <main className="min-h-screen px-6">
        <div className="max-w-lg mx-auto pt-28 sm:pt-36 pb-28 sm:pb-36 flex flex-col">

          {/* ── Hero ─────────────────────────────────────────────── */}
          <p className="event-enter-1 font-mono-regular text-xs uppercase tracking-widest text-soft-peach-700 mb-6">
            How it works
          </p>

          <h1 className="event-enter-2 font-serif-regular text-5xl sm:text-6xl text-black tracking-tight leading-[1.05] mb-8">
            See your friends.<br />Actually.
          </h1>

          <p className="event-enter-3 font-sans-regular text-base sm:text-lg text-zinc-600 leading-relaxed max-w-sm mb-24 sm:mb-28">
            Murmr makes it easy to let the people you care about know what
            you&apos;re up to — and actually get together.
          </p>

          {/* ── Steps ────────────────────────────────────────────── */}
          <ol className="event-enter-4 flex flex-col mb-24">

            <li className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-full bg-soft-peach-400 flex items-center justify-center shrink-0">
                  <span className="font-mono-regular text-xs text-black">01</span>
                </div>
                <div className="w-px flex-1 bg-soft-peach-200 my-3" />
              </div>
              <div className="pb-14 pt-2">
                <h2 className="font-mono-bold text-sm text-black mb-3">Get on Murmr</h2>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed max-w-xs">
                  Download the app and set up your profile. Two minutes. No algorithm, no ads — just you and your people.
                </p>
              </div>
            </li>

            <li className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-full bg-soft-peach-400 flex items-center justify-center shrink-0">
                  <span className="font-mono-regular text-xs text-black">02</span>
                </div>
                <div className="w-px flex-1 bg-soft-peach-200 my-3" />
              </div>
              <div className="pb-14 pt-2">
                <h2 className="font-mono-bold text-sm text-black mb-3">Invite your mates</h2>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed max-w-xs">
                  Tap share and send them your personal link. When they join, they&apos;re already in your circle — no searching, no following, no faff.
                </p>
              </div>
            </li>

            <li className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-full bg-soft-peach-400 flex items-center justify-center shrink-0">
                  <span className="font-mono-regular text-xs text-black">03</span>
                </div>
              </div>
              <div className="pt-2">
                <h2 className="font-mono-bold text-sm text-black mb-3">Start murmuring</h2>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed max-w-xs">
                  Let people know what you&apos;re up to. A murmr goes out to your circle and anyone who&apos;s free can jump in.
                </p>
              </div>
            </li>

          </ol>

          {/* ── Divider ──────────────────────────────────────────── */}
          <div className="event-enter-5 h-px bg-soft-peach-200 mb-16" />

          {/* ── Use cases ────────────────────────────────────────── */}
          <h2 className="event-enter-5 font-serif-regular text-3xl sm:text-4xl text-black tracking-tight mb-12">
            What would you murmr?
          </h2>

          <ul className="event-enter-6 flex flex-col gap-5 mb-24">
            <li className="bg-white rounded-2xl border border-soft-peach-100 px-6 py-5 flex gap-5 items-start">
              <span className="text-2xl mt-0.5 shrink-0">📍</span>
              <div>
                <p className="font-mono-bold text-sm text-black mb-2">Far from your mates?</p>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed">
                  Let them know when you&apos;re free for a call, a visit, or just a catch-up. No group chat scheduling hell.
                </p>
              </div>
            </li>
            <li className="bg-white rounded-2xl border border-soft-peach-100 px-6 py-5 flex gap-5 items-start">
              <span className="text-2xl mt-0.5 shrink-0">🎉</span>
              <div>
                <p className="font-mono-bold text-sm text-black mb-2">Heading somewhere fun?</p>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed">
                  Dropping into a gig, a park, a pub? Send a murmr and see who wants to tag along.
                </p>
              </div>
            </li>
            <li className="bg-white rounded-2xl border border-soft-peach-100 px-6 py-5 flex gap-5 items-start">
              <span className="text-2xl mt-0.5 shrink-0">🏡</span>
              <div>
                <p className="font-mono-bold text-sm text-black mb-2">WFH today?</p>
                <p className="font-sans-regular text-sm text-zinc-600 leading-relaxed">
                  Invite people to pop round for a coffee. Your living room is a venue now.
                </p>
              </div>
            </li>
          </ul>

          {/* ── CTA ──────────────────────────────────────────────── */}
          <div className="event-enter-7 flex flex-col items-center gap-5">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-signup'))}
              className="bg-soft-peach-500 hover:bg-soft-peach-600 text-white font-mono-regular text-base px-10 py-5 rounded-xl shadow-md transition-colors duration-200"
            >
              Sign up for early access →
            </button>
            <p className="font-mono-regular text-xs text-zinc-400">
              No spam. Just a list of people to reach out to when we launch ❤️
            </p>
          </div>

          {/* ── Back link ────────────────────────────────────────── */}
          <div className="event-enter-8 text-center mt-20">
            <a
              href="/"
              className="font-mono-regular text-xs text-zinc-400 hover:text-black transition-colors duration-200"
            >
              ← Back to home
            </a>
          </div>

        </div>
      </main>

      <SignupModal />
    </>
  )
}
