'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function DifferenceSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="difference" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-4 sm:gap-6 py-12 sm:py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          How murmr is different
        </h2>

        {/* Paragraph explanation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-4 sm:mt-12">

          {/* Section One */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-4 sm:mt-12">

            <img
              src="/pig.svg"
              alt=""
              className="w-16 sm:w-20 h-auto"
            />

            <h3 className="text-xl sm:text-2xl font-semibold">
              Non-profit
            </h3>

            <p className="font-sans-regular">
              This means we don't have perverse incentives to make the platform worse to squeeze more money out.
            </p>

            <p className="font-sans-regular">
              Like Wikipedia, we are a public good that relies on donations. That means we have to stay good *for you*, the users.
            </p>

          </div>

          {/* Section Two */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-4 sm:mt-12">

            <img
              src="/vote.svg"
              alt=""
              className="w-16 sm:w-20 h-auto"
            />

            <h3 className="text-xl sm:text-2xl font-semibold">
              Worker and user owned
            </h3>

            <p className="font-sans-regular">
              We are also a worker and user co-op. This means that any user who wants to have a say in the direction of the platform, can.
            </p>

            <p className="font-sans-regular">
              This will be a democratic platform, with power firmly in the hands of workers and users (and no creepy billionaire bosses).
            </p>

          </div>

          {/* Section Three */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-4 sm:mt-12">

            <img
              src="/spy.svg"
              alt=""
              className="w-16 sm:w-20 h-auto"
            />

            <h3 className="text-xl sm:text-2xl font-semibold">
              No data harvesting
            </h3>

            <p className="font-sans-regular">
              Because we rely on donations, we can ensure that user data is utterly private, wiped whenever possible, and never sold — unlike big tech.
            </p>

            <p className="font-sans-regular">
              The platform is the product; you are the owner.
            </p>

          </div>

          {/* Section Four */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-4 sm:mt-12">

            <img
              src="/mates.svg"
              alt=""
              className="w-16 sm:w-20 h-auto"
            />

            <h3 className="text-xl sm:text-2xl font-semibold">
              Actually see your friends, easily
            </h3>

            <p className="font-sans-regular">
              We have no incentive to poison the minds of 15-year olds and addict them to their screens.
            </p>

            <p className="font-sans-regular">
              Our entire motivational structure is about improving people's lives, so hopefully people like you will want to donate to keep murmr going.
            </p>
          </div>
        </div>

        {/* Scroll down to continue */}
        <button
          onClick={() => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-row items-center gap-2 sm:gap-6 mt-8 sm:mt-24 cursor-pointer hover:opacity-70 transition-opacity"
        >

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-auto object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            So why call it "murmr"?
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
