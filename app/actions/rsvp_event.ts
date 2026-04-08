"use server"

import { writeExternalRsvp } from "@/lib/matrix"

export type RsvpState = {
  success: boolean
  error?: string
}

export async function rsvpEvent(
  localpart: string,
  _prevState: RsvpState,
  formData: FormData
): Promise<RsvpState> {
  // Honeypot — bots fill this; humans don't
  if (formData.get("company")) return { success: true }

  const name = (formData.get("name") as string)?.trim() || ""
  const countryCode = (formData.get("country_code") as string) || "+44"
  const rawPhone = (formData.get("phone_number") as string)?.trim()
  const phone = rawPhone ? `${countryCode}${rawPhone.replace(/^0/, "")}` : null

  if (!phone) {
    return { success: false, error: "Please enter a phone number." }
  }

  const ok = await writeExternalRsvp(localpart, phone, name, "accepted")
  if (!ok) {
    return { success: false, error: "Could not save your RSVP. Please try again." }
  }

  return { success: true }
}
