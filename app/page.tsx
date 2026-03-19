"use client";

import { joinWaitlist, WaitlistState } from "./actions/join_waitlist";
import { joinCoop, CoopJoinState } from "./actions/join_coop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel
} from "@/components/ui/field";
import { useActionState, useEffect, useState } from "react";


const initalState: WaitlistState = {
  success: false
}
const coopInitialState: CoopJoinState = { 
  success: false  
}

export default function Home() {

  const [state, formAction] = useActionState<WaitlistState, FormData>(
    joinWaitlist, 
    initalState
  )

  const [coopState, coopFormAction] = useActionState<CoopJoinState, FormData>(
    joinCoop,
    coopInitialState
  )

  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [showCoopSignup, setShowCoopSignup] = useState(false);
  const [showCoopSuccess, setShowCoopSuccess] = useState(false);
  const [showCoopError, setShowCoopError] = useState(false);

  { /* Update success and error states for signup */ }
  useEffect(() => {
    if (state?.success) {
      setShowSuccess(true)
    }

    if (state?.error) {
      setShowError(true)
    }
  }, [state])

  { /* Update success and error states for coop signup */ }
  useEffect(() => {
    if (coopState?.success) {
      setShowCoopSuccess(true)
      setShowCoopSignup(false)
    }

    if (coopState?.error) {
      setShowCoopError(true)
    }
  }, [coopState])

  { /* Scroll reveal */ }
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center dark:bg-black px-4 sm:px-6">
      
      
      <main className="min-h-screen w-full max-w-2xl flex flex-col items-center justify-center bg-background text-foreground p-4">
          

        <div className="flex flex-col items-center text-center gap-6">
          
          {/* Title */}
          <h1 className="font-serif-regular tracking-tight text-black dark:text-zinc-100
                         text-5xl sm:text-7xl md:text-8xl mt-12">
            murmr
          </h1>

          {/* Tag line */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-md">
            The social media app that wants to get you off your phone.
          </p>
          <div/>
          
          {/* Four columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-start mt-6">

            {/* Non-profit */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="pig.svg"
                className="w-20 h-full"
              />
              <p className="font-mono-regular">
                Not for Profit
              </p>
            </div>

            {/* Worker and user owned */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="vote.svg"
                className="w-20 h-full object-cover"
              />
              <p className="font-mono-regular">
                Worker and User owned
              </p>
            </div>

            {/* Anti-survalience capitalism */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="spy.svg"
                className="w-20 h-full object-cover"
              />
              <p className="font-mono-regular">
                No data harvesting
              </p>
            </div>

            {/* About actual human connection */}
            <div className="flex flex-col items-center gap-1">
              <img
                src="mates.svg"
                className="w-20 h-full object-cover"
              />
              <p className="font-mono-regular">
                Actually see your friends, easily
              </p>
            </div>

          </div>
          
          {/* Scroll down to continue */}
          <div className="flex flex-row items-center gap-2 sm:gap-6 mt-12 sm:mt-24">

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />

            <p className="text-sm sm:text-2xl font-serif-regular font-semibold text-center">
              Welcome to the future of the internet
            </p>

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />

          </div>

          {/* Why big tech is broken */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12 sm:mt-24">
            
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
                  className="w-full h-full p-15"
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
                  className="w-full h-full p-15"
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
                  className="w-full h-full p-15"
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
                  className="w-full h-full p-15"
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
          </div>

          {/* Scroll down to continue */}
          <div data-reveal className="flex flex-row items-center gap-2 sm:gap-6 mt-12 sm:mt-24">

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />

            <p className="text-sm sm:text-2xl font-mono-regular font-semibold text-center">
              So what's next?
            </p>

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />
          </div>


          
          {/* Introducing our solutuion */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12 sm:mt-24">
            
            {/* Big title to frame murmr */}
            <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
              Introducing murmr
            </h2>

            {/* Big column with our four point introduction to murnmr */}

            {/* Point one */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

              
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
                className="w-full h-full p-10 space-y-10"
              />

            </div>



            {/* Point two */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

              {/* Image two */}
              <img
                src="friend-circle.svg"
                className="w-full h-full"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

              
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
                className="w-full h-full"
              />
            </div>


            {/* Point Four */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-start mt-12">

              {/* Image two */}
              <img
                src="distance.svg"
                className="w-full h-full"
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
          </div>

          {/* Phase two (once we reach a certain size) */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12 sm:mt-24">
            
            {/* Big title to frame murmr */}
            <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
              Phase 2: Murmr Communities
            </h2>

            {/* Three paragraphs going down the screen */}
            <div className="flex flex-col gap-6 w-full">

              {/* First paragraph (skewed left) */}
              <div className="flex justify-start mt-6">

                <p className="max-w-md w-full">
                  With a popular enough platform, Murmr will launch its community wing, reconnecting us to the neigbours around us.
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
          </div>

          {/* My murmr is different (more detail on manifesto) */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12 sm:mt-24">
            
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
                  // TODO: fix this to make scale well. 
                  className="w-20 h-full"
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
                  className="w-20 h-full"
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
                  className="w-20 h-full"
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
                  className="w-20 h-full"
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
          </div>



          {/* Why the name murmr? */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12">
            
            {/* Big title to frame murmr */}
            <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
              Why "Murmr"?
            </h2>

            {/* Why choose murmr? */}
            <div className="flex flex-col items-center justify-center gap-6 mt-6">

              {/* Column of words */}
              <div className="flex flex-wrap justify-center gap-6 sm:gap-12">

                <p className="font-bold">
                  Decentralised
                </p>

                <p className="font-bold">
                  Organic
                </p>

                <p className="font-bold">
                  Social
                </p>

                <p className="font-bold">
                  Non-hierarchical
                </p>

              </div>

              <img
                src="murmuration.jpg"
                className="w-full max-w-lg h-auto mx-auto"
              />

              {/* Another column of words */}
              <div className="flex flex-wrap justify-center gap-6 sm:gap-12">

                <p className="font-bold">
                  Collective
                </p>

                <p className="font-bold">
                  Neutral
                </p>

                <p className="font-bold">
                  Beautiful
                </p>

                <p className="font-bold">
                  A new dawn for the internet
                </p>

              </div>
            </div>
          </div>



          {/* Join the alpha waiting list */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12">
            
            {/* Big title to frame murmr */}
            <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
              Join the alpha waiting list!
            </h2>

            <p className="mt-3">
              Be the first to known when Murmr is ready to spread its wings. Oh, and why not get your friends to sign-up too?
            </p>

            <div className="w-full max-w-md border border-zinc-300 rounded-xl p-6">

              <FieldGroup className="space-y-1">

                <form action={formAction} className="space-y-6">

                  <Field>
                    <FieldLabel className="text-sm color-sandy-clay-50 font-medium text-zinc-700 dark:text-zinc-300">
                      Name
                    </FieldLabel>
                    <Input
                      name="name"
                      id="fieldgroup-name"
                      placeholder="Name (optional)"
                      className="color-alabaster-grey-950 mt-1"
                    />
                  </Field>

                  <Field>
                    <FieldLabel className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Phone
                    </FieldLabel>
                    <Input
                      name="phone"
                      id="fieldgroup-phone"
                      placeholder="+44 xxxxx xxxxx"
                      className="mt-1"
                    />
                  </Field>

                  <Field>
                    <FieldLabel className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Email
                    </FieldLabel>
                    <Input
                      name="email"
                      id="fieldgroup-email"
                      placeholder="name@example.com"
                      className="mt-1"
                    />
                  </Field>

                  {/* Honeypot field, if filled out, likely a bot */}
                  <input name="company" tabIndex={-1} className="hidden" />

                  <div className="flex justify-between pt-4 gap-6">
                    <Button variant="outline"
                    >
                      Reset
                    </Button>

                    <Button
                      variant="outline"
                      size="lg"
                      type="submit"
                    >
                      Submit
                    </Button>
                  </div>

                  {showError && (
                    <div
                      className="fixed inset-0 flex items-center justify-center bg-black/40"
                      onClick={() => setShowError(false)}
                    >

                      <div
                        className="bg-white p-6 rounded-xl shadow-lg relative"
                        onClick={(e) => e.stopPropagation()}
                      >

                        <button
                          onClick={() => setShowError(false)}
                          className="absolute top-3 right-3 text-zinc-500 hover:text-black"
                        >
                          ✕
                        </button>

                        <h2 className="text-lg font-semibold">Error</h2>

                        <p className="text-sm mt-2">
                          {state?.error}
                        </p>

                      </div>

                    </div>
                  )}

                </form>

                {showSuccess && (
                  <div
                    className="fixed inset-0 flex items-center justify-center bg-black/40"
                    onClick={() => setShowSuccess(false)}
                  >

                    <div
                      className="bg-white p-6 rounded-xl shadow-lg relative"
                      onClick={(e) => e.stopPropagation()}
                    >

                      <button
                        onClick={() => setShowSuccess(false)}
                        className="absolute top-3 right-3 text-zinc-500 hover:text-black"
                      >
                        ✕
                      </button>

                      <h2 className="text-lg font-semibold">Success 🎉</h2>

                      <p className="text-sm mt-2">
                        Thanks! We'll be in touch soon.
                      </p>

                      <Button
                        className="mt-4 w-full"
                        onClick={() => setShowSuccess(false)}
                      >
                        Close
                      </Button>

                    </div>

                  </div>
                )}

                

              </FieldGroup>
            </div>
          </div>



          {/* Co-op member sign-up */}
          <div data-reveal className="flex flex-col items-center gap-6 mt-12">
            
            {/* Big title to frame murmr */}
            <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
              Want to be a co-op member?
            </h2>

            <p>
              Help shape the future of the platform. Totally free. For anyone interested in being part of the flock.
            </p>

            <div>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => {
                  setShowCoopSignup(true)
                  setShowCoopSuccess(false)
                  setShowCoopError(false)
                }}
              >
                Sign-up
              </Button>
            </div>

            {/* Signup Modal */}
            {showCoopSignup && (
              <div
                className="fixed inset-0 flex items-center justify-center
                          bg-black/40 backdrop-blur-sm z-50
                          transition-all duration-200 scale-100"
                onClick={() => setShowCoopSignup(false)}
              >
                
                <div
                  className="relative w-full max-w-2xl mx-6
                            bg-white dark:bg-zinc-900
                            rounded-2xl shadow-xl p-8
                            max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >

                  {/* Close button */}
                  <button
                    onClick={() => setShowCoopSignup(false)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-black dark:hover:text-white"
                  >
                    ✕
                  </button>

                  <h2 className="text-2xl font-semibold mb-6">
                    Become a co-op member
                  </h2>

                  <form
                    className="space-y-6"
                    onSubmit={async (e) => {
                      e.preventDefault()
                      setShowCoopSuccess(false)
                      setShowCoopError(false)

                      const formData = new FormData(e.currentTarget)
                      await coopFormAction(formData)
                    }}
                  >

                    {/* Name */}
                    <div>
                      <label className="text-sm font-medium">
                        Name
                      </label>
                      <Input
                        name="name"
                        placeholder="Your name"
                        className="mt-1"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-sm font-medium">
                        Email
                      </label>
                      <Input
                        name="email"
                        placeholder="name@example.com"
                        className="mt-1"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="text-sm font-medium">
                        Phone
                      </label>
                      <Input
                        name="phone"
                        placeholder="+44 xxxxx xxxxx"
                        className="mt-1"
                      />
                    </div>

                    {/* Free text */}
                    <div>
                      <label className="text-sm font-medium">
                        What excites you about Murmr?
                      </label>

                      <textarea
                        name="motivation"
                        rows={4}
                        placeholder="Tell us what interests you about the platform or how you'd like to contribute."
                        className="mt-1 w-full rounded-md border border-zinc-300 p-3 text-sm
                                  dark:bg-zinc-800 dark:border-zinc-700"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-4 pt-4">

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowCoopSignup(false)}
                      >
                        Cancel
                      </Button>

                      <Button 
                        type="submit" 
                        size="lg"
                      >
                        Submit
                      </Button>

                    </div>

                  </form>

                  {/* Success / Error overlays */}
                  {(showCoopSuccess || showCoopError) && (
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => {
                          setShowCoopSuccess(false)
                          setShowCoopError(false)
                        }}
                      />

                      {showCoopSuccess && (
                        <div className="relative bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-lg max-w-md w-full">
                          <button
                            onClick={() => setShowCoopSuccess(false)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-black dark:hover:text-white"
                          >
                            ✕
                          </button>
                          <h2 className="text-2xl font-semibold mb-4">Thank you! 🎉</h2>
                          <p className="text-sm">
                            Your co-op signup has been received. We'll be in touch soon.
                          </p>
                          <Button className="mt-6 w-full" onClick={() => setShowCoopSuccess(false)}>
                            Close
                          </Button>
                        </div>
                      )}

                      {showCoopError && (
                        <div className="relative bg-white p-6 rounded-xl shadow-lg max-w-md w-full">
                          <button
                            onClick={() => setShowCoopError(false)}
                            className="absolute top-3 right-3 text-zinc-500 hover:text-black"
                          >
                            ✕
                          </button>
                          <h2 className="text-lg font-semibold">Error</h2>
                          <p className="text-sm mt-2">{coopState?.error}</p>
                        </div>
                      )}
                    </div>
                  )}
                  
                </div>

              </div>
            )}
          </div>


          {/* Scroll down to continue */}
          <div data-reveal className="flex flex-row items-center gap-2 sm:gap-6 mt-12 sm:mt-24">

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />

            <p className="text-sm sm:text-2xl font-semibold text-center">
              How long till launch?
            </p>

            <img
              src="arrow-down.svg"
              className="w-8 sm:w-20 h-full object-cover shrink-0"
            />

          </div>


        </div>
      </main>
    </div>
  );
}