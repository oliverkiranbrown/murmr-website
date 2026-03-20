'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function ProblemSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="problem" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-6 py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          Big Tech is broken.
        </h2>

        {/* Paragraph explanation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

          {/* Section One - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="steal.svg"
              alt=""
              className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto p-4 sm:p-10"
            />

            {/* Semi-title: you are the product */}
            <h3 className="text-2xl font-mono-bold font-semibold gap-7">
              You are the product.
            </h3>

            {/* Paraghraph 1 */}
            <p className="font-sans-regular gap-7">
              You don't pay for social media because you are not the customer, you are the product.
            </p>

            {/* Paraghraph 2 */}
            <p className="font-sans-regular gap-7">
              Big tech farms you for your data and your attention, selling both to the highest bidder.
            </p>

          </div>

          {/* Section Two - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="argument.svg"
              alt=""
              className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto p-4 sm:p-10"
            />

            {/* Semi-title: you are the product */}
            <h3 className="text-2xl font-mono-bold font-semibold gap-7">
              Division = Engagement.
            </h3>

            {/* Paraghraph 3 */}
            <p className="font-sans-regular gap-7">
              Big tech keeps you locked into your screen by whatever means neccessary.
            </p>

            {/* Paraghraph 4 */}
            <p className="font-sans-regular gap-7">
              This means algorithmns that fuel hatred and contempt for our fellow humans.
            </p>

          </div>

          {/* Section three - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="thinking.svg"
              alt=""
              className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto p-4 sm:p-10"
            />

            {/* Semi-title: questioning the addiction */}
            <h3 className="text-2xl font-mono-bold font-semibold gap-7">
              "Social" media?
            </h3>

            {/* Paraghraph 5 */}
            <p className="font-sans-regular gap-7">
              Instead of connecting us to the humans around us, social media has created an addictive, digital alternative to actual socialising.
            </p>

            {/* Paraghraph 6 */}
            <p className="font-sans-regular gap-7">
              It is making us isolated, divided and radicalised.
            </p>

          </div>

          {/* Section Four - column */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Image of companies harvesting your attention for profit */}
            <img
              src="baby-poo.svg"
              alt=""
              className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto p-4 sm:p-10"
            />

            {/* Semi-title: enshitification */}
            <h3 className="text-2xl font-mono-bold font-semibold gap-7">
              It keeps getting shitter.
            </h3>

            {/* Paraghraph 7 */}
            <p className="font-sans-regular gap-7">
              When your social world is owned by a for-profit company, and you're not even the customer, you have no voice to shape it.
            </p>

            {/* Paraghraph 8 */}
            <p className="font-sans-regular gap-7">
              As big tech squeezes more ads into the platform and more money out of you, there's nothing you can do.
            </p>

          </div>

        </div>

        {/* Scroll down to continue */}
        <div className="flex flex-row items-center gap-2 sm:gap-6 mt-12 sm:mt-24">

          <img
            src="arrow-down.svg"
            alt=""
            className="w-8 sm:w-20 h-full object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            So what's next?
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
