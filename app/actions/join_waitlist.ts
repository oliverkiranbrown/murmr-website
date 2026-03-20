"use server"

import { sql } from "@/lib/db"

export type WaitlistState = {
  success: boolean
  error?: string
}

export async function joinWaitlist(prevState: WaitlistState, formData: FormData): Promise<WaitlistState> {

    const company = formData.get("company")

    // Honeypot field, if filled out, likely a bot
    if (company) {
        return { success: false }
    }

    const name = formData.get("name") as string
    const countryCode = (formData.get("country_code") as string) || "+44"
    const phoneNumber = (formData.get("phone_number") as string)?.trim()
    // Strip leading zero before prepending country code (standard international format)
    const phone = phoneNumber ? `${countryCode}${phoneNumber.replace(/^0/, '')}` : null
    const email = formData.get("email") as string
    const coopInterest = formData.get("coop_interest") === "on"
    const motivation = formData.get("motivation") as string | null

    if (!email && !phone) {
        return { success: false, error: "Please provide either email or phone number" }
    }

    await sql`
        INSERT INTO leads (name, phone, email, coop_interest, motivation)
        VALUES (${name}, ${phone}, ${email}, ${coopInterest}, ${motivation ?? null})
    `

    return { success: true }

}
