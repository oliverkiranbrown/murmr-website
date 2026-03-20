'use client'

import { joinWaitlist, WaitlistState } from '@/app/actions/join_waitlist'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { useActionState, useEffect, useRef, useState } from 'react'
import { useSlideInView } from '@/components/slides/useSlideInView'
import Footer from '@/components/footer'
import ShareSection from '@/components/sections/ShareSection'

const initialState: WaitlistState = { success: false }

export default function WaitlistSlide() {
  const [state, formAction] = useActionState<WaitlistState, FormData>(
    joinWaitlist,
    initialState
  )

  const [showModal, setShowModal] = useState(false)
  const [showErrorToast, setShowErrorToast] = useState(false)
  const [coopChecked, setCoopChecked] = useState(false)
  const [contactError, setContactError] = useState(false)

  useEffect(() => {
    if (state?.success) setShowModal(true)
    if (state?.error) setShowErrorToast(true)
  }, [state])

  const { ref, isInView } = useSlideInView()

  // Reset inner scroll to top when snapping back to this slide
  const slideRef = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slide = slideRef.current
    const scrollArea = scrollAreaRef.current
    if (!slide || !scrollArea) return

    let wasVisible = false

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisible) {
          scrollArea.scrollTop = 0
        }
        wasVisible = entry.isIntersecting
      },
      { threshold: 0.5 }
    )

    observer.observe(slide)
    return () => observer.disconnect()
  }, [])

  return (
    // Manually construct the slide so Footer sits at the bottom of the scroll content
    <div ref={slideRef} id="waitlist" className="h-screen w-screen snap-start flex flex-col overflow-hidden">

      {/* Scrollable content — Footer lives inside here so it only appears when scrolled to the bottom */}
      <div ref={scrollAreaRef} className="flex-1 overflow-y-auto flex flex-col">

        <div
          ref={ref}
          className={`flex flex-col items-center gap-6 py-8 sm:py-12 px-4 sm:px-6 w-full max-w-2xl mx-auto flex-1 transition-all duration-[600ms] ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >

          <h2 className="font-serif-regular font-bold tracking-tight text-black dark:text-zinc-100
                         text-3xl sm:text-5xl">
            Join the alpha waiting list!
          </h2>

          <p className="mt-1">
            Be the first to know when Murmr is ready to spread its wings. Oh, and why not get your friends to sign-up too?
          </p>

          <div className="w-full max-w-md border border-zinc-300 rounded-xl p-5 sm:p-6">
            <FieldGroup className="space-y-1">
              <form
                action={formAction}
                className="space-y-5 sm:space-y-6"
                onSubmit={(e) => {
                  const form = e.currentTarget
                  const email = (form.elements.namedItem('email') as HTMLInputElement)?.value.trim()
                  const phone = (form.elements.namedItem('phone_number') as HTMLInputElement)?.value.trim()
                  if (!email && !phone) {
                    e.preventDefault()
                    setContactError(true)
                  } else {
                    setContactError(false)
                  }
                }}
              >

                <Field>
                  <FieldLabel className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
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
                  <div className="flex mt-1 gap-2">
                    <select
                      name="country_code"
                      defaultValue="+44"
                      className="h-9 rounded-md border border-input bg-transparent px-2 py-1 text-sm shadow-xs
                                 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50
                                 focus-visible:border-ring transition-[color,box-shadow]"
                    >
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+353">🇮🇪 +353</option>
                      <option value="+61">🇦🇺 +61</option>
                      <option value="+64">🇳🇿 +64</option>
                      <option value="+33">🇫🇷 +33</option>
                      <option value="+49">🇩🇪 +49</option>
                      <option value="+31">🇳🇱 +31</option>
                      <option value="+34">🇪🇸 +34</option>
                      <option value="+39">🇮🇹 +39</option>
                      <option value="+46">🇸🇪 +46</option>
                      <option value="+47">🇳🇴 +47</option>
                      <option value="+45">🇩🇰 +45</option>
                      <option value="+351">🇵🇹 +351</option>
                    </select>
                    <Input
                      name="phone_number"
                      id="fieldgroup-phone"
                      type="tel"
                      placeholder="7700 900 000"
                      className="flex-1"
                      onChange={() => setContactError(false)}
                    />
                  </div>
                </Field>

                <Field>
                  <FieldLabel className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Email
                  </FieldLabel>
                  <Input
                    name="email"
                    id="fieldgroup-email"
                    type="email"
                    placeholder="name@example.com"
                    className="mt-1"
                    onChange={() => setContactError(false)}
                  />
                </Field>

                {contactError && (
                  <p className="text-sm text-red-500">
                    Please enter at least an email or phone number.
                  </p>
                )}

                {/* Co-op interest checkbox */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    name="coop_interest"
                    id="coop_interest"
                    checked={coopChecked}
                    onChange={(e) => setCoopChecked(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-zinc-300"
                    style={{ accentColor: 'var(--color-soft-peach-500)' }}
                  />
                  <label htmlFor="coop_interest" className="text-sm text-zinc-700 dark:text-zinc-300">
                    I'm interested in joining the co-op — help shape the future of the platform.
                  </label>
                </div>

                {/* Motivation textarea — shown only when checkbox is ticked */}
                {coopChecked && (
                  <div>
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      What excites you about Murmr? <span className="font-normal">(optional)</span>
                    </label>
                    <textarea
                      name="motivation"
                      rows={3}
                      placeholder="Tell us what interests you about the platform or how you'd like to contribute."
                      className="mt-1 w-full rounded-md border border-zinc-300 p-3 text-sm
                                dark:bg-zinc-800 dark:border-zinc-700"
                    />
                  </div>
                )}

                {/* Honeypot field */}
                <input name="company" tabIndex={-1} className="hidden" />

                <div className="flex justify-between pt-3 gap-6">
                  <Button variant="outline" type="reset" onClick={() => setCoopChecked(false)}>
                    Reset
                  </Button>
                  <Button variant="outline" size="lg" type="submit">
                    Submit
                  </Button>
                </div>

              </form>
            </FieldGroup>
          </div>

          <ShareSection />

        </div>

        {/* Footer is inside the scroll area — only visible when scrolled to the very bottom */}
        <Footer />

      </div>

      {/* ── Full-screen success modal ── */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false) }}
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-8 max-w-sm w-full relative flex flex-col gap-5">

            {/* Close button */}
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close"
              className="absolute top-4 right-4 text-zinc-400 hover:text-black dark:hover:text-white text-xl leading-none"
            >
              ✕
            </button>

            {/* Celebration */}
            <div className="text-center">
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="font-serif-regular text-2xl font-bold mb-2 text-black dark:text-zinc-100">
                You're in!
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                Thanks for signing up to the Murmr alpha waiting list. We'll be in touch when the app is ready to fly.
              </p>
            </div>

            {/* Share prompt */}
            <div className="border-t border-zinc-200 dark:border-zinc-700 pt-5">
              <p className="text-xs font-mono-regular text-zinc-500 text-center mb-4 tracking-widest uppercase">
                Help us grow — spread the word
              </p>
              <ShareSection />
            </div>

            {/* Dismiss */}
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setShowModal(false)}
            >
              Got it!
            </Button>

          </div>
        </div>
      )}

      {/* Small error toast */}
      {showErrorToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-lg p-6 max-w-xs w-full">
          <button
            onClick={() => setShowErrorToast(false)}
            aria-label="Close"
            className="absolute top-3 right-3 text-zinc-400 hover:text-black dark:hover:text-white"
          >
            ✕
          </button>
          <p className="font-semibold">Something went wrong</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{state?.error}</p>
        </div>
      )}

    </div>
  )
}
