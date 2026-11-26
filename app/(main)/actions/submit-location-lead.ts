"use server"

import { getSupabaseServer } from "@/lib/supabase/server"
import { CONTACT_EMAIL } from "@/lib/constants"

interface LocationLeadPayload {
  name: string
  email: string
  phone: string
  website_url: string
  source: string
}

export async function submitLocationLead(
  data: LocationLeadPayload
): Promise<{ success: boolean; error?: string }> {
  if (!data.name.trim() || !data.email.trim() || !data.phone.trim() || !data.website_url.trim()) {
    return { success: false, error: "All fields are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    return { success: false, error: "Please enter a valid email address." }
  }

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch {
    console.error("[location-lead] Supabase client init failed")
    return {
      success: false,
      error: `Server configuration error. Please email ${CONTACT_EMAIL} directly.`,
    }
  }

  try {
    const { error } = await supabase.from("contact_submissions").insert({
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      website: data.website_url.trim(),
      company: data.source,
      goals: `location-page-hero`,
    })

    if (error) {
      console.error("[location-lead] Supabase insert failed:", JSON.stringify(error))
      return {
        success: false,
        error: `Failed to save. Please email ${CONTACT_EMAIL} directly.`,
      }
    }

    return { success: true }
  } catch (err) {
    console.error(
      "[location-lead] Unexpected:",
      err instanceof Error ? err.message : String(err)
    )
    return {
      success: false,
      error: `Something went wrong. Please email ${CONTACT_EMAIL} directly.`,
    }
  }
}
