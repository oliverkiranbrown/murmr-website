'use client'

import { Button } from '@/components/ui/button'
import { useSlideInView } from '@/components/slides/useSlideInView'
import Footer from '@/components/footer'

function openSignupModal() {
  window.dispatchEvent(new CustomEvent('open-signup'))
}

export default function WaitlistSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <div id="waitlist" className="min-h-[100dvh] sm:h-screen w-full sm:w-screen sm:snap-start flex flex-col sm:overflow-hidden">

      {/* Scrollable content */}
      <div className="flex-1 sm:overflow-y-auto flex flex-col">
        <div
          ref={ref}
          className={`flex flex-col items-center text-center gap-6 px-4 sm:px-6 py-8 sm:py-12 w-full max-w-2xl mx-auto my-auto transition-all duration-[600ms] ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >

          <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
            Ready to join the murmuration?
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-md">
            Be the first to know when Murmr launches. Sign up now and help us build a better internet 🕊️
          </p>

          <Button
            onClick={openSignupModal}
            size="lg"
            className="mt-2 bg-soft-peach-500 hover:bg-soft-peach-600 text-white border-0 px-8 py-6 text-base font-mono-regular rounded-xl shadow-md"
          >
            Sign up for early access →
          </Button>

          <p className="text-xs text-zinc-400 font-mono-regular">
            No spam. Just a list of people to reach out to when we launch ❤️
          </p>

        </div>

        {/* Footer only visible when scrolled to the bottom */}
        <Footer />
      </div>

    </div>
  )
}
