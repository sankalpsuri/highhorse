"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { CONTACT_EMAIL } from "@/lib/constants"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"

interface LocationLeadPayload {
  name: string
  email: string
  phone: string
  website_url: string
  source: string
  honeypot?: string
}

export async function submitLocationLead(
  data: LocationLeadPayload
): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[location-lead] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`location:${ip}`)) {
    console.log("[location-lead] skip: rate-limited", ip)
    return { success: false, error: "Too many submissions. Please wait a minute." }
  }

  if (!data.name.trim() || !data.email.trim() || !data.phone.trim() || !data.website_url.trim()) {
    console.log("[location-lead] skip: missing required fields")
    return { success: false, error: "All fields are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    console.log("[location-lead] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: "Location Page Lead",
        pageUrl: data.source,
        replyToEmail: data.email.trim(),
        fields: {
          Name: data.name.trim(),
          Email: data.email.trim(),
          Phone: data.phone.trim(),
          "Website URL": data.website_url.trim(),
          Source: data.source,
        },
      })
    } catch (err) {
      console.error("[location-lead] Email notification failed:", err instanceof Error ? err.message : String(err))
    }
  })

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
