'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function SolutionSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="solution" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-4 sm:gap-6 py-12 sm:py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          Introducing murmr
        </h2>

        {/* Point one */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-4 sm:mt-12">

          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-2 sm:mt-12">

            <h3 className="text-xl sm:text-2xl font-semibold">
              See what's happening
            </h3>

            <p className="font-sans-regular">
              Murmr removes all the friction involved in meeting up or catching up with friends and family.
            </p>

            <p className="font-sans-regular">
              Like a digital noticeboard, in one tap you can see all the events, hangouts and catchup calls you have been invited to.
            </p>

            <p className="font-sans-regular">
              No endless notifications. No new groupchats for every event. Just check the app when you have free time you want to fill.
            </p>

          </div>

          <img
            src="/calendar-search.svg"
            alt=""
            className="w-full h-auto max-w-[160px] sm:max-w-full mx-auto p-3 sm:p-8 order-first sm:order-last"
          />

        </div>

        {/* Point two */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-4 sm:mt-12">

          <img
            src="/friend-circle.svg"
            alt=""
            className="w-full h-auto max-w-[160px] sm:max-w-full mx-auto order-first"
          />

          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-2 sm:mt-12">

            <h3 className="text-xl sm:text-2xl font-semibold">
              Create new events
            </h3>

            <p className="font-sans-regular">
              With a few taps, create a new hangout, whether a chill night in, park run, or a big night out.
            </p>

            <p className="font-sans-regular">
              Easily invite whatever combination of people you'd be happy to come along.
            </p>

            <p className="font-sans-regular">
              Friends can comment to check details, but the key information won't get buried in a groupchat.
            </p>

          </div>
        </div>

        {/* Point three */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-4 sm:mt-12">

          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-2 sm:mt-12">

            <h3 className="text-xl sm:text-2xl font-semibold">
              New ways to socialise
            </h3>

            <p className="font-sans-regular">
              As well as planning fixed events, Murmr allows you to translate small village drop-in culture to our big, scattered cities.
            </p>

            <p className="font-sans-regular">
              Share that you'll be home or working at a café all day, and your selected friends can see and drop in if they're passing.
            </p>

            <p className="font-sans-regular">
              Murmr lets you easily put up hangs that would be too casual to bother messaging loads of people over, helping us bring back a more passive social life.
            </p>

          </div>

          <img
            src="/bffs.svg"
            alt=""
            className="w-full h-auto max-w-[160px] sm:max-w-full mx-auto order-first sm:order-last"
          />
        </div>

        {/* Point Four */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-4 sm:mt-12">

          <img
            src="/distance.svg"
            alt=""
            className="w-full h-auto max-w-[160px] sm:max-w-full mx-auto order-first"
          />

          <div className="flex flex-col items-center gap-4 sm:gap-6 mt-2 sm:mt-12">

            <h3 className="text-xl sm:text-2xl font-semibold">
              Connections to people further afield
            </h3>

            <p className="font-sans-regular">
              Connect to friends and family further afield, whether through a proper, old-fashioned catchup call or a gaming session.
            </p>

            <p className="font-sans-regular">
              It's always a nightmare coordinating times for a call, with two people messaging over potential shared gaps in the diary.
            </p>

            <p className="font-sans-regular">
              Murmr fixes this problem by reversing the planning. You know when you are free. You know the people you'd like to catch up with. Share the slot and see which friend bags it and calls you, in-app or out.
            </p>
          </div>
        </div>

        {/* Scroll down to continue */}
        <button
          onClick={() => document.getElementById('communities')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-row items-center gap-2 sm:gap-6 mt-8 sm:mt-24 cursor-pointer hover:opacity-70 transition-opacity"
        >

          <img
            src="/arrow-down.svg"
            alt=""
            className="w-6 sm:w-20 h-auto object-cover shrink-0"
          />

          <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
            And that's just the beginning...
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
