"use server"

import { sql } from "@/lib/db"

export type CoopJoinState = {
  success: boolean
  error?: string
}

export async function joinCoop(prevState: CoopJoinState, formData: FormData): Promise<CoopJoinState> {

    const company = formData.get("company")

    // Honeypot field, if filled out, likely a bot
    if (company) {
        return { success: false }       
    }

    const name = formData.get("name") as string
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const motivation = formData.get("motivation") as string   

    if (!email && !phone) {
        return { success: false, error: "Please provide either email or phone number" }
    }

    await sql`
        INSERT INTO coop_signups (name, email, phone, motivation)
        VALUES (${name}, ${email}, ${phone}, ${motivation})
    `;

    return { success: true }

}