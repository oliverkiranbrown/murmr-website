'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function HeroSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="hero" overflowing className="min-h-[100dvh]">
      <div
        ref={ref}
        className={`flex flex-col items-center text-center gap-4 sm:gap-6 px-4 sm:px-6 pt-20 pb-8 sm:py-0 my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Title */}
        <h1 className="font-serif-regular tracking-tight text-black dark:text-zinc-100
                       text-5xl sm:text-7xl md:text-8xl mt-4 sm:mt-12">
          murmr
        </h1>

        {/* Tag line */}
        <p className="text-base sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-md">
          The social media app that wants to get you off your phone.
        </p>

        {/* Four columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-start mt-2 sm:mt-6">

          {/* Non-profit */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="/pig.svg"
              alt=""
              className="w-14 sm:w-20 h-auto"
            />
            <p className="font-mono-regular text-xs sm:text-sm">
              Not for Profit
            </p>
          </div>

          {/* Worker and user owned */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="/vote.svg"
              alt=""
              className="w-14 sm:w-20 h-auto object-cover"
            />
            <p className="font-mono-regular text-xs sm:text-sm">
              Worker and User owned
            </p>
          </div>

          {/* Anti-surveillance capitalism */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="/spy.svg"
              alt=""
              className="w-14 sm:w-20 h-auto object-cover"
            />
            <p className="font-mono-regular text-xs sm:text-sm">
              No data harvesting
            </p>
          </div>

          {/* About actual human connection */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="/mates.svg"
              alt=""
              className="w-14 sm:w-20 h-auto object-cover"
            />
            <p className="font-mono-regular text-xs sm:text-sm">
              Actually see your friends, easily
            </p>
          </div>

        </div>

        {/* CTA — clear blue link to open signup modal */}
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('open-signup'))}
          className="font-mono-regular text-sm text-blue-500 hover:text-blue-700 underline underline-offset-4 transition-colors duration-200 py-4 px-6 sm:p-10"
        >
          🕊️ Sign up for early access 🕊️
        </button>

        {/* Scroll down to continue */}
        <button
          onClick={() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-row items-center gap-2 sm:gap-6 mb-6 sm:mb-0 sm:mt-6 cursor-pointer hover:opacity-70 transition-opacity"
        >

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-full object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-serif-regular font-semibold text-center">
            Welcome to the future of the internet
          </p>

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-full object-cover shrink-0"
          />

        </button>

      </div>
    </Slide>
  )
}
