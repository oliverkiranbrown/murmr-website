'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function CommunitiesSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="communities" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-5 sm:gap-6 py-12 sm:py-16 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Coming soon badge */}
        <span className="text-xs font-mono-regular font-semibold tracking-widest uppercase px-3 py-1 rounded-full border border-soft-peach-400 text-soft-peach-700 bg-soft-peach-50">
          Coming soon
        </span>

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          Phase 2: Murmr Communities
        </h2>

        {/* Three paragraphs going down the screen */}
        <div className="flex flex-col gap-5 sm:gap-6 w-full mt-2 sm:mt-6">

          {/* First paragraph (skewed left) */}
          <div className="flex justify-start">
            <p className="max-w-md w-full">
              With a popular enough platform, Murmr will launch its community wing, reconnecting us to the neighbours around us.
            </p>
          </div>

          {/* Second paragraph (skewed right) */}
          <div className="flex sm:justify-end">
            <p className="max-w-md w-full">
              Instead of needing to find or start a Facebook group, or something at a local community centre (if austerity has left any standing), Murmr allows decentralised community organising.
            </p>
          </div>

          {/* Third paragraph (skewed left) */}
          <div className="flex justify-start">
            <p className="w-full">
              Families could plan sports days at the park, 5 footy hopefuls could put out the word for 5 strangers for a five-a-side, street parties and community clean-up actions could be shared on a platform everybody is already using!
            </p>
          </div>
        </div>

        {/* Scroll down to continue */}
        <button
          onClick={() => document.getElementById('difference')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-row items-center gap-2 sm:gap-6 mt-8 sm:mt-16 cursor-pointer hover:opacity-70 transition-opacity"
        >
          <img src="/arrow-down.svg" alt="" className="w-6 sm:w-20 h-auto object-cover shrink-0" />
          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            But wait, there's more...
          </p>
          <img src="/arrow-down.svg" alt="" className="w-6 sm:w-20 h-auto object-cover shrink-0" />
        </button>

      </div>
    </Slide>
  )
}
