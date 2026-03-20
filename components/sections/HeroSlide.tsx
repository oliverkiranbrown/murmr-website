'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function HeroSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="hero">
      <div
        ref={ref}
        className={`flex flex-col items-center text-center gap-6 px-4 sm:px-6 transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Title */}
        <h1 className="font-serif-regular tracking-tight text-black dark:text-zinc-100
                       text-5xl sm:text-7xl md:text-8xl mt-12">
          murmr
        </h1>

        {/* Tag line */}
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-md">
          The social media app that wants to get you off your phone.
        </p>

        {/* Four columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-start mt-6">

          {/* Non-profit */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="pig.svg"
              alt=""
              className="w-20 h-auto"
            />
            <p className="font-mono-regular">
              Not for Profit
            </p>
          </div>

          {/* Worker and user owned */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="vote.svg"
              alt=""
              className="w-20 h-auto object-cover"
            />
            <p className="font-mono-regular">
              Worker and User owned
            </p>
          </div>

          {/* Anti-survalience capitalism */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="spy.svg"
              alt=""
              className="w-20 h-auto object-cover"
            />
            <p className="font-mono-regular">
              No data harvesting
            </p>
          </div>

          {/* About actual human connection */}
          <div className="flex flex-col items-center gap-1">
            <img
              src="mates.svg"
              alt=""
              className="w-20 h-auto object-cover"
            />
            <p className="font-mono-regular">
              Actually see your friends, easily
            </p>
          </div>

        </div>

        {/* CTA */}
        <button
          onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-mono-regular text-sm text-zinc-400 hover:text-zinc-600 underline underline-offset-4 transition-colors duration-200 p-10"
        >
          ↓ Sign up for early access ↓
        </button>

        {/* Scroll down to continue */}
        <div className="flex flex-row items-center gap-2 sm:gap-6 mt-6 sm:mt-12">

          <img
            src="arrow-down.svg"
            alt=""
            className="w-8 sm:w-20 h-full object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-serif-regular font-semibold text-center">
            Welcome to the future of the internet
          </p>

          <img
            src="arrow-down.svg"
            alt=""
            className="w-8 sm:w-20 h-full object-cover shrink-0"
          />

        </div>

      </div>
    </Slide>
  )
}
