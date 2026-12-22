"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"
import { CONTACT_EMAIL } from "@/lib/constants"

interface SeoLandingFormPayload {
  name: string
  email: string
  phone: string
  website?: string
  problem?: string
  want?: string
  formId: "hero" | "footer" | "popup"
  honeypot?: string
}

export async function submitSeoLandingForm(
  data: SeoLandingFormPayload
): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[seo-landing] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`seo-landing:${ip}`)) {
    console.log("[seo-landing] skip: rate-limited", ip)
    return { success: false, error: "Too many submissions. Please wait a minute." }
  }

  if (!data.name.trim() || !data.email.trim()) {
    console.log("[seo-landing] skip: missing required fields")
    return { success: false, error: "Name and email are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    console.log("[seo-landing] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: `SEO Landing (${data.formId})`,
        pageUrl: "/seo-landing",
        replyToEmail: data.email.trim(),
        fields: {
          Name: data.name.trim(),
          Email: data.email.trim(),
          Phone: data.phone.trim() || undefined,
          Website: data.website?.trim() || undefined,
          Challenge: data.problem?.trim() || undefined,
          Goal: data.want?.trim() || undefined,
        },
      })
    } catch (err) {
      console.error("[seo-landing] Email notification failed:", err instanceof Error ? err.message : String(err))
    }
  })

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch {
    console.error("[seo-landing] Supabase client init failed")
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
      company: "seo-landing-page",
      goals: `seo-landing-${data.formId}`,
      offering: data.website?.trim() || data.problem?.trim() || null,
      outcome: data.want?.trim() || null,
    })

    if (error) {
      console.error("[seo-landing] Supabase insert failed:", JSON.stringify(error))
      return {
        success: false,
        error: `Failed to save. Please email ${CONTACT_EMAIL} directly.`,
      }
    }

    return { success: true }
  } catch (err) {
    console.error(
      "[seo-landing] Unexpected:",
      err instanceof Error ? err.message : String(err)
    )
    return {
      success: false,
      error: `Something went wrong. Please email ${CONTACT_EMAIL} directly.`,
    }
  }
}
