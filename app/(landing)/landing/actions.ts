"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"
import { CONTACT_EMAIL } from "@/lib/constants"

interface LandingFormPayload {
  name: string
  email: string
  phone: string
  problem: string
  want: string
  source: string
  honeypot?: string
}

export async function submitLandingForm(
  data: LandingFormPayload
): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[landing] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`landing:${ip}`)) {
    console.log("[landing] skip: rate-limited", ip)
    return { success: false, error: "Too many submissions. Please wait a minute." }
  }

  if (!data.name.trim() || !data.email.trim()) {
    console.log("[landing] skip: missing required fields")
    return { success: false, error: "Name and email are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    console.log("[landing] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: `Landing Page (${data.source})`,
        pageUrl: "/landing",
        replyToEmail: data.email.trim(),
        fields: {
          Name: data.name.trim(),
          Email: data.email.trim(),
          Phone: data.phone.trim() || undefined,
          Challenge: data.problem.trim() || undefined,
          Goal: data.want.trim() || undefined,
        },
      })
    } catch (err) {
      console.error("[landing] Email notification failed:", err instanceof Error ? err.message : String(err))
    }
  })

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch {
    console.error("[landing] Supabase client init failed")
    return {
      success: false,
      error: `Server configuration error. Please email ${CONTACT_EMAIL} directly.`,
    }
  }

  try {
    const { error } = await supabase.from("contact_submissions").insert({
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim() || null,
      company: data.source,
      goals: "landing-page enquiry",
      offering: data.problem.trim() || null,
      outcome: data.want.trim() || null,
    })

    if (error) {
      console.error("[landing] Supabase insert failed:", JSON.stringify(error))
      return {
        success: false,
        error: `Failed to save. Please email ${CONTACT_EMAIL} directly.`,
      }
    }

    return { success: true }
  } catch (err) {
    console.error("[landing] Unexpected:", err instanceof Error ? err.message : String(err))
    return {
      success: false,
      error: `Something went wrong. Please email ${CONTACT_EMAIL} directly.`,
    }
  }
}
