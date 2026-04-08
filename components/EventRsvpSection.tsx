'use client'

import { useActionState, useRef, useState } from 'react'
import type { RsvpState } from '@/app/actions/rsvp_event'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'

const initialState: RsvpState = { success: false }

type RsvpAction = (_prevState: RsvpState, formData: FormData) => Promise<RsvpState>

// ── Modal ────────────────────────────────────────────────────────────────────

function RsvpModal({ onClose, rsvpAction }: { onClose: () => void; rsvpAction: RsvpAction }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [phoneError, setPhoneError] = useState(false)
  const [state, formAction, isPending] = useActionState<RsvpState, FormData>(
    rsvpAction,
    initialState
  )

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md relative flex flex-col max-h-[90vh] overflow-y-auto">

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-900 text-xl leading-none z-10 transition-colors"
        >
          ✕
        </button>

        {state.success ? (
          /* ── Success ── */
          <div className="p-8 flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 rounded-full bg-soft-peach-100 flex items-center justify-center text-2xl">
              🕊️
            </div>
            <div>
              <h3 className="font-serif-regular text-2xl text-zinc-900 mb-1">You&rsquo;re in!</h3>
              <p className="font-sans-regular text-sm text-zinc-500 leading-relaxed">
                We&rsquo;ll reach out when it&rsquo;s time to fly.
              </p>
            </div>
            <Button variant="outline" className="w-full mt-2 font-mono-regular" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : (
          /* ── Form ── */
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div className="text-center">
              <h3 className="font-serif-regular text-2xl text-zinc-900">RSVP on web</h3>
              <p className="font-sans-regular text-sm text-zinc-500 mt-1">
                We&rsquo;ll contact you with details closer to the time.
              </p>
            </div>

            <FieldGroup className="space-y-1">
              <form
                ref={formRef}
                action={formAction}
                className="space-y-4"
                onSubmit={(e) => {
                  const phone = (e.currentTarget.elements.namedItem('phone_number') as HTMLInputElement)?.value.trim()
                  if (!phone) {
                    e.preventDefault()
                    setPhoneError(true)
                  } else {
                    setPhoneError(false)
                  }
                }}
              >
                <Field>
                  <FieldLabel className="text-sm font-medium text-zinc-700">
                    Name <span className="font-normal text-zinc-400">(optional)</span>
                  </FieldLabel>
                  <Input name="name" placeholder="Your name" className="mt-1" />
                </Field>

                <Field>
                  <FieldLabel className="text-sm font-medium text-zinc-700">
                    Phone number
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
                      onChange={() => setPhoneError(false)}
                    />
                  </div>
                  {phoneError && (
                    <p className="text-sm text-red-500 mt-1">Please enter a phone number.</p>
                  )}
                  {state.error && (
                    <p className="text-sm text-red-500 mt-1">{state.error}</p>
                  )}
                </Field>

                {/* Honeypot */}
                <input name="company" tabIndex={-1} className="hidden" />

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-soft-peach-500 hover:bg-soft-peach-600 text-white border-0 font-mono-regular"
                  size="lg"
                >
                  {isPending ? 'Sending…' : 'Send →'}
                </Button>
              </form>
            </FieldGroup>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Section ──────────────────────────────────────────────────────────────────

export default function EventRsvpSection({ rsvpAction }: { rsvpAction: RsvpAction }) {
  const [modalOpen, setModalOpen] = useState(false)

  function handleInApp() {
    console.log('[EventRsvpSection] In App RSVP tapped — placeholder')
  }

  return (
    <>
      <section className="flex flex-col items-center gap-5 pt-2 pb-2">
        <div className="flex flex-col items-center gap-1.5">
          <p className="font-mono-regular text-[11px] uppercase tracking-[0.12em] text-alabaster-grey-400">
            Your response
          </p>
          <h2 className="font-serif-regular text-3xl text-alabaster-grey-900">RSVP</h2>
        </div>

        <div className="flex gap-3 w-full">
          {/* In App */}
          <button
            onClick={handleInApp}
            className="flex-1 flex flex-col items-center justify-center gap-1.5 py-5 rounded-[14px]
                       bg-soft-peach-100 border border-soft-peach-200
                       hover:bg-soft-peach-200 active:scale-[0.97]
                       transition-all duration-150 cursor-pointer"
          >
            <span className="text-2xl">📱</span>
            <span className="font-mono-regular text-xs uppercase tracking-widest text-alabaster-grey-700">
              In App
            </span>
          </button>

          {/* On Web */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 flex flex-col items-center justify-center gap-1.5 py-5 rounded-[14px]
                       bg-soft-peach-100 border border-soft-peach-200
                       hover:bg-soft-peach-200 active:scale-[0.97]
                       transition-all duration-150 cursor-pointer"
          >
            <span className="text-2xl">🌐</span>
            <span className="font-mono-regular text-xs uppercase tracking-widest text-alabaster-grey-700  ">
              On Web
            </span>
          </button>
        </div>
      </section>

      {modalOpen && <RsvpModal onClose={() => setModalOpen(false)} rsvpAction={rsvpAction} />}
    </>
  )
}
