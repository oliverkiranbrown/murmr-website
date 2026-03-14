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
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string

    if (!email && !phone) {
        return { success: false, error: "Please provide either email or phone number" }
    }

    await sql`
        INSERT INTO leads (name, phone, email)
        VALUES (${name}, ${phone}, ${email})
    `

    return { success: true }

}