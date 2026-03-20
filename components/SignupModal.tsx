'use client'

import { joinWaitlist, WaitlistState } from '@/app/actions/join_waitlist'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { useActionState, useEffect, useRef, useState } from 'react'
import ShareSection from '@/components/sections/ShareSection'

const initialState: WaitlistState = { success: false }

export default function SignupModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasAutoShown, setHasAutoShown] = useState(false)
  const [coopChecked, setCoopChecked] = useState(false)
  const [contactError, setContactError] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const [state, formAction, isPending] = useActionState<WaitlistState, FormData>(
    joinWaitlist,
    initialState
  )

  const succeeded = !!state?.success

  // Listen for the global open-signup event
  useEffect(() => {
    function open() { setIsOpen(true) }
    window.addEventListener('open-signup', open)
    return () => window.removeEventListener('open-signup', open)
  }, [])

  // Listen for the 60%-scroll trigger (fired once by SlideNav)
  useEffect(() => {
    function autoOpen() {
      if (!hasAutoShown) {
        setHasAutoShown(true)
        setIsOpen(true)
      }
    }
    window.addEventListener('open-signup-auto', autoOpen)
    return () => window.removeEventListener('open-signup-auto', autoOpen)
  }, [hasAutoShown])

  function close() { setIsOpen(false) }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md relative flex flex-col max-h-[90vh] overflow-y-auto">

        {/* Close button */}
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black dark:hover:text-white text-xl leading-none z-10"
        >
          ✕
        </button>

        {succeeded ? (
          /* ── Success state ── */
          <div className="p-8 flex flex-col gap-5">
            <div className="text-center">
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="font-serif-regular text-2xl font-bold mb-2 text-black dark:text-zinc-100">
                You're in!
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                Thanks for signing up. We'll be in touch when Murmr is ready to fly.
              </p>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-700 pt-5">
              <p className="text-xs font-mono-regular text-zinc-400 text-center mb-4 tracking-widest uppercase">
                Help us grow — spread the word
              </p>
              <ShareSection />
            </div>

            <Button variant="outline" className="w-full" onClick={close}>
              Got it!
            </Button>
          </div>
        ) : (
          /* ── Form state ── */
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div className="px-8 text-center">
              <h3 className="font-serif-regular text-2xl font-bold text-black dark:text-zinc-100">
                Join the alpha waiting list
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Be first to know when Murmr is ready to spread its wings.
              </p>
            </div>

            <FieldGroup className="space-y-1">
              <form
                ref={formRef}
                action={formAction}
                className="space-y-4"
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
                  <Input name="name" placeholder="Name (optional)" className="mt-1" />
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
                    type="email"
                    placeholder="name@example.com"
                    className="mt-1"
                    onChange={() => setContactError(false)}
                  />
                </Field>

                {contactError && (
                  <p className="text-sm text-red-500">Please enter at least an email or phone number.</p>
                )}
                {state?.error && (
                  <p className="text-sm text-red-500">{state.error}</p>
                )}

                {/* Co-op interest */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    name="coop_interest"
                    id="modal-coop"
                    checked={coopChecked}
                    onChange={(e) => setCoopChecked(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-zinc-300"
                    style={{ accentColor: 'var(--color-soft-peach-500)' }}
                  />
                  <label htmlFor="modal-coop" className="text-sm text-zinc-700 dark:text-zinc-300">
                    I'm interested in joining the co-op — help shape the future of the platform.
                  </label>
                </div>

                {coopChecked && (
                  <div>
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      What excites you about Murmr?{' '}
                      <span className="font-normal">(optional)</span>
                    </label>
                    <textarea
                      name="motivation"
                      rows={3}
                      placeholder="Tell us what interests you about the platform or how you'd like to contribute."
                      className="mt-1 w-full rounded-md border border-zinc-300 p-3 text-sm dark:bg-zinc-800 dark:border-zinc-700"
                    />
                  </div>
                )}

                {/* Honeypot */}
                <input name="company" tabIndex={-1} className="hidden" />

                <div className="flex gap-3 pt-2">
                  <Button
                    variant="outline"
                    type="reset"
                    onClick={() => setCoopChecked(false)}
                    disabled={isPending}
                    className="shrink-0"
                  >
                    Reset
                  </Button>
                  <Button variant="outline" size="lg" type="submit" disabled={isPending} className="flex-1">
                    {isPending ? 'Sending…' : 'Sign me up →'}
                  </Button>
                </div>
              </form>
            </FieldGroup>
          </div>
        )}
      </div>
    </div>
  )
}
