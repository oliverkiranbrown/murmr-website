'use client'

import Slide from '@/components/slides/Slide'
import { useSlideInView } from '@/components/slides/useSlideInView'

export default function SolutionSlide() {
  const { ref, isInView } = useSlideInView()

  return (
    <Slide id="solution" overflowing>
      <div
        ref={ref}
        className={`flex flex-col items-center gap-6 py-12 px-4 sm:px-6 w-full max-w-2xl my-auto transition-all duration-[600ms] ease-out ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >

        {/* Big title to frame murmr */}
        <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                     text-3xl sm:text-5xl">
          Introducing murmr
        </h2>

        {/* Point one */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-12">

          {/* Intro Paragraph One */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Semi-title: enshitification */}
            <h3 className="text-2xl font-semibold gap-7">
              See what's happening
            </h3>

            {/* Paraghraph 1 */}
            <p className="font-sans-regular gap-7">
              Murmr removes all the friction involved in meeting up or catching up with friends and family.
            </p>

            {/* Paraghraph 2 */}
            <p className="font-sans-regular gap-7">
              Like a digital noticeboard, in one tap you can see all the events, hangouts and catchup calls you have been invited to.
            </p>

            {/* Paraghraph 3 */}
            <p className="font-sans-regular gap-7">
              No endless notifications. No new groupchats for every event. Just check the app when you have free time you want to fill.
            </p>

          </div>

          {/* Image one */}
          <img
            src="calendar-search.svg"
            alt=""
            className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto p-4 sm:p-8"
          />

        </div>

        {/* Point two */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-12">

          {/* Image two */}
          <img
            src="friend-circle.svg"
            alt=""
            className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto"
          />

          {/* Intro Paragraph One */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Semi-title: make new events */}
            <h3 className="text-2xl font-semibold gap-7">
              Create new events
            </h3>

            {/* Paraghraph 4 */}
            <p className="font-sans-regular gap-7">
              With a few taps, create a new hangout, whether a chill night in, park run, or a big night out.
            </p>

            {/* Paraghraph 5 */}
            <p className="font-sans-regular gap-7">
              Easily invite whatever combination of people you'd be happy to come along.
            </p>

            {/* Paraghraph 6 */}
            <p className="font-sans-regular gap-7">
              Friends can comment to check details, but the key infomation won't get buried in a groupchat.
            </p>

          </div>
        </div>

        {/* Point three */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-12">

          {/* Intro Paragraph One */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Semi-title: enshitification */}
            <h3 className="text-2xl font-semibold gap-7">
              New ways to socialise
            </h3>

            {/* Paraghraph 1 */}
            <p className="font-sans-regular gap-7">
              As well as planning fixed events, Murmr allows you to translate small village drop-in culture to our big, scattered cities.
            </p>

            {/* Paraghraph 2 */}
            <p className="font-sans-regular gap-7">
              Share that you'll be home or working at a café all day, and your selected friends can see and drop in if they're passing.
            </p>

            {/* Paraghraph 3 */}
            <p className="font-sans-regular gap-7">
              Murmr lets you easily put up hangs that would be too casual to bother messaging loads of people over, helping us bring back a more passive social life.
            </p>

          </div>

          {/* Image one */}
          <img
            src="bffs.svg"
            alt=""
            className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto"
          />
        </div>

        {/* Point Four */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center mt-12">

          {/* Image two */}
          <img
            src="distance.svg"
            alt=""
            className="w-full h-auto max-w-[200px] sm:max-w-full mx-auto"
          />

          {/* Intro Paragraph One */}
          <div className="flex flex-col items-center gap-6 mt-12">

            {/* Semi-title: make new events */}
            <h3 className="text-2xl font-semibold gap-7">
              Connections to people further afield
            </h3>

            {/* Paraghraph 4 */}
            <p className="font-sans-regular gap-7">
              Connect to friends and family further afield, whether through a proper, old-fashioned catchup call or a gaming session.
            </p>

            {/* Paraghraph 5 */}
            <p className="font-sans-regular gap-7">
              It's always a nightmare coordinating times for a call, with two people messaging over potential shared gaps in the diary.
            </p>

            {/* Paraghraph 6 */}
            <p className="font-sans-regular gap-7">
              Murmr fixes this problem by reversing the planning. You know when you are free. You know the people you'd like to catch up with. Share the slot and see which friend bags it and calls you, in-app or out.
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
            And that's just the beginning...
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
