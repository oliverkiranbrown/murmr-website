'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function WhyMurmrSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="why" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-4 sm:gap-6 py-12 sm:py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          Why "Murmr"?
        </h2>

        {/* Why choose murmr? */}
        <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 mt-2 sm:mt-6">

          {/* Column of words */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-12">
            <p className="font-bold">Decentralised</p>
            <p className="font-bold">Organic</p>
            <p className="font-bold">Social</p>
            <p className="font-bold">Non-hierarchical</p>
          </div>

          <figure className="w-full max-w-xs sm:max-w-lg mx-auto">
            <img
              src="/murmuration.jpg"
              alt="A murmuration of starlings in flight"
              className="w-full h-auto"
            />
            <figcaption className="text-center text-xs text-zinc-400 font-mono-regular mt-1.5">
              © <a
                href="https://sorensolkaer.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-600 transition-colors underline underline-offset-2"
              >Søren Solkær</a>
            </figcaption>
          </figure>

          {/* Another column of words */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-12">
            <p className="font-bold">Collective</p>
            <p className="font-bold">Neutral</p>
            <p className="font-bold">Beautiful</p>
            <p className="font-bold">A new dawn for the internet</p>
          </div>
        </div>

        {/* Scroll down to continue */}
        <button
          onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-row items-center gap-2 sm:gap-6 mt-4 sm:mt-16 mb-4 sm:mb-0 cursor-pointer hover:opacity-70 transition-opacity"
        >

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-auto object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            Ready to join the flok?
          </p>

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-auto object-cover shrink-0"
          />

        </button>

      </div>
    </Slide>
  )
}
