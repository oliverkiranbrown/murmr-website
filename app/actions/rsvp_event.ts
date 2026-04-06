"use server"

export type RsvpState = {
  success: boolean
  error?: string
}

export async function rsvpEvent(
  _prevState: RsvpState,
  formData: FormData
): Promise<RsvpState> {
  // Honeypot — bots fill this; humans don't
  if (formData.get("company")) return { success: true }

  const name = (formData.get("name") as string)?.trim() || null
  const countryCode = (formData.get("country_code") as string) || "+44"
  const rawPhone = (formData.get("phone_number") as string)?.trim()
  const phone = rawPhone ? `${countryCode}${rawPhone.replace(/^0/, "")}` : null

  if (!phone) {
    return { success: false, error: "Please enter a phone number." }
  }

  // TODO: persist RSVP — write to database / send Matrix invite acceptance
  console.log("[rsvp_event] RSVP received:", { name, phone })

  return { success: true }
}
