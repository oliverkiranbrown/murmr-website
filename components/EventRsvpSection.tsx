'use client'

import { useActionState, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

// ── Confetti burst ────────────────────────────────────────────────────────────

const CONFETTI = [
  { angle: -80, dist: 52, color: '#f9c86c', size: 5 },
  { angle: -45, dist: 62, color: '#f4d0a4', size: 7 },
  { angle: -10, dist: 48, color: '#f7b53b', size: 5 },
  { angle: 25,  dist: 58, color: '#fbda9d', size: 6 },
  { angle: 60,  dist: 50, color: '#f5a30a', size: 4 },
  { angle: 95,  dist: 56, color: '#f9c86c', size: 7 },
  { angle: 130, dist: 46, color: '#f4d0a4', size: 5 },
  { angle: 165, dist: 60, color: '#f7b53b', size: 6 },
  { angle: 200, dist: 50, color: '#fbda9d', size: 4 },
  { angle: 235, dist: 54, color: '#f9c86c', size: 5 },
  { angle: 270, dist: 44, color: '#f5a30a', size: 7 },
  { angle: 305, dist: 58, color: '#f4d0a4', size: 5 },
]

function ConfettiBurst() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {CONFETTI.map((p, i) => {
        const rad = (p.angle * Math.PI) / 180
        const tx = Math.cos(rad) * p.dist
        const ty = Math.sin(rad) * p.dist
        return (
          <div
            key={i}
            className="confetti-piece absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
              top: '38%',
              left: '50%',
              '--tx': `${tx}px`,
              '--ty': `${ty}px`,
              animationDelay: `${i * 0.018}s`,
            } as CSSProperties}
          />
        )
      })}
    </div>
  )
}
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
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      style={{ background: "oklch(8% 0.01 50 / 0.45)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-soft-peach-50 rounded-3xl w-full max-w-md relative flex flex-col max-h-[85vh] overflow-y-auto shadow-2xl">

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-alabaster-grey-400 hover:text-alabaster-grey-800 text-lg leading-none z-10 transition-colors"
        >
          ✕
        </button>

        {state.success ? (

          /* ── Success ── */
          <div className="p-8 sm:p-10 flex flex-col items-center gap-5 text-center relative overflow-hidden">
            <ConfettiBurst />
            <div className="event-enter-1 text-5xl mt-2" role="img" aria-label="Dove">
              🕊️
            </div>
            <div className="event-enter-2">
              <h3 className="font-serif-regular text-2xl text-alabaster-grey-900 mb-2">
                You&rsquo;re in!
              </h3>
              <p className="font-sans-regular text-sm text-alabaster-grey-500 leading-relaxed">
                We&rsquo;ll text you a reminder before the event. See you there.
              </p>
            </div>
            <Button
              variant="outline"
              className="event-enter-3 w-full mt-2 font-mono-regular text-xs tracking-widest uppercase border-soft-peach-200 text-alabaster-grey-600 hover:bg-soft-peach-100"
              onClick={onClose}
            >
              Done
            </Button>
          </div>

        ) : (

          /* ── Form ── */
          <div className="p-6 sm:p-8 flex flex-col gap-6">

            <div>
              <h3 className="font-serif-regular text-2xl text-alabaster-grey-900 mb-1.5">
                Count me in
              </h3>
              <p className="font-sans-regular text-sm text-alabaster-grey-500 leading-relaxed">
                Leave your number and we&rsquo;ll be in touch before the event.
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
                  <FieldLabel className="text-sm font-medium text-alabaster-grey-700">
                    Name <span className="font-normal text-alabaster-grey-400">(optional)</span>
                  </FieldLabel>
                  <Input
                    name="name"
                    placeholder="Your name"
                    className="mt-1 bg-white border-soft-peach-200 focus:border-sandy-clay-300"
                  />
                </Field>

                <Field>
                  <FieldLabel className="text-sm font-medium text-alabaster-grey-700">
                    Phone number
                  </FieldLabel>
                  <p className="font-sans-regular text-xs text-alabaster-grey-400 mt-0.5 mb-2">
                    We&rsquo;ll use this to contact you with details closer to the time.
                  </p>
                  <div className="flex gap-2">
                    <select
                      name="country_code"
                      defaultValue="+44"
                      className="h-9 rounded-md border border-soft-peach-200 bg-white px-2 py-1 text-sm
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
                      className="flex-1 bg-white border-soft-peach-200"
                      onChange={() => setPhoneError(false)}
                    />
                  </div>
                  {phoneError && (
                    <p className="font-sans-regular text-sm text-red-500 mt-1.5">
                      Please enter a phone number.
                    </p>
                  )}
                  {state.error && (
                    <p className="font-sans-regular text-sm text-red-500 mt-1.5">
                      {state.error}
                    </p>
                  )}
                </Field>

                {/* Honeypot */}
                <input name="company" tabIndex={-1} className="hidden" aria-hidden />

                <Button
                  type="submit"
                  disabled={isPending}
                  className="rsvp-pulse w-full bg-soft-peach-500 hover:bg-soft-peach-600 active:scale-[0.98] text-white border-0 font-mono-regular text-xs tracking-widest uppercase py-6 transition-all duration-150"
                  size="lg"
                >
                  {isPending ? 'Sending…' : "I'm going →"}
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

  return (
    <>
      <section className="flex flex-col items-center gap-5 text-center">

        {/* Heading */}
        <div className="flex items-center gap-4 w-full">
          <div className="flex-1 border-t border-alabaster-grey-600" />
          <p className="font-sans-regular text-[11px] uppercase tracking-[0.14em] text-sandy-clay-600 shrink-0">
            Join us?
          </p>
          <div className="flex-1 border-t border-alabaster-grey-600" />
        </div>

        {/* Primary CTA */}
        <button
          onClick={() => setModalOpen(true)}
          className="w-full py-5 bg-soft-peach-500 hover:bg-soft-peach-600 active:scale-[0.98]
                     text-white font-mono-regular text-xs tracking-widest uppercase
                     rounded-2xl transition-all duration-200 shadow-sm hover:shadow-md"
        >
          Count me in →
        </button>

        {/* In-App — disabled with tooltip */}
        <div className="relative group flex justify-center">
          <button
            disabled
            aria-disabled="true"
            className="font-mono-regular text-[10px] uppercase tracking-[0.1em] text-alabaster-grey-300 cursor-not-allowed select-none py-1"
          >
            RSVP in the Murmr app
          </button>
          {/* Tooltip */}
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full mb-3 left-1/2 -translate-x-1/2
                       bg-alabaster-grey-900 text-soft-peach-50 font-sans-regular text-xs
                       px-3.5 py-2 rounded-xl whitespace-nowrap shadow-lg
                       opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            Coming soon — you&rsquo;ll need the Murmr app
            {/* Tooltip arrow */}
            <span
              aria-hidden
              className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent"
              style={{ borderTopColor: "var(--color-alabaster-grey-900)" }}
            />
          </span>
        </div>

      </section>

      {modalOpen && (
        <RsvpModal onClose={() => setModalOpen(false)} rsvpAction={rsvpAction} />
      )}
    </>
  )
}
