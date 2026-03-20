'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function DifferenceSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="difference" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-6 py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          How murmr is different
        </h2>

        {/* Paragraph explanation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

          {/* Section One - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="pig.svg"
              alt=""
              className="w-20 h-auto"
            />

            {/* Semi-title: you are the product */}
            <h3 className="text-2xl font-semibold gap-7">
              Non-profit
            </h3>

            {/* Paraghraph 1 */}
            <p className="font-sans-regular gap-7">
              This means we don't have perverse incentives to make the platform worse to squeeze more money out.
            </p>

            {/* Paraghraph 2 */}
            <p className="font-sans-regular gap-7">
              Like Wikipedia, we are a public good that relies on donations. That means we have to stay good *for you*, the users.
            </p>

          </div>

          {/* Section Two - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="vote.svg"
              alt=""
              className="w-20 h-auto"
            />

            {/* Semi-title: you are the product */}
            <h3 className="text-2xl font-semibold gap-7">
              Worker and user owned
            </h3>

            {/* Paraghraph 3 */}
            <p className="font-sans-regular gap-7">
              We are also a worker and user co-op. This means that any user who wants to have a say in the direction of the platform, can.
            </p>

            {/* Paraghraph 4 */}
            <p className="font-sans-regular gap-7">
              This will be a democratic platform, with power firmly in the hands of workers and users (and no creepy billionaire bosses).
            </p>

          </div>

          {/* Section three - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="spy.svg"
              alt=""
              className="w-20 h-auto"
            />

            {/* Semi-title: questioning the addiction */}
            <h3 className="text-2xl font-semibold gap-7">
              No data harvesting
            </h3>

            {/* Paraghraph 5 */}
            <p className="font-sans-regular gap-7">
              Because we rely on donations, we can ensure that user data is utterly private, wiped whenever possible, and never sold — unlike big tech.
            </p>

            {/* Paraghraph 6 */}
            <p className="font-sans-regular gap-7">
              The platform is the product; you are the owner.
            </p>

          </div>

          {/* Section Four - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="mates.svg"
              alt=""
              className="w-20 h-auto"
            />

            {/* Semi-title: enshitification */}
            <h3 className="text-2xl font-semibold gap-7">
              Actually see your friends, easily
            </h3>

            {/* Paraghraph 7 */}
            <p className="font-sans-regular gap-7">
              We have no incentive to poision the minds of 15-year olds and addict them to their screens.
            </p>

            {/* Paraghraph 8 */}
            <p className="font-sans-regular gap-7">
              Our entire motivational structure is about improving people's lives, so hopefully people like you will want to donate to keep murmr going.
            </p>
          </div>
        </div>

        {/* Scroll down to continue */}
        <div className="flex flex-row items-center gap-2 sm:gap-6 mt-12 sm:mt-24">

          <img
            src="arrow-down.svg"
            alt=""
            className="w-8 sm:w-20 h-auto object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            So why call it "murmr"?
          </p>

          <img
            src="arrow-down.svg"
            alt=""
            className="w-8 sm:w-20 h-auto object-cover shrink-0"
          />

        </div>

      </div>
    </Slide>
  )
}
