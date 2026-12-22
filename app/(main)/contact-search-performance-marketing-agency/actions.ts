"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { CONTACT_EMAIL } from "@/lib/constants"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"

interface ContactPayload {
  goals: string[]
  company: string
  website: string
  offering: string
  region: string
  spend: string
  timeline: string
  outcome: string
  name: string
  role: string
  email: string
  phone: string
  honeypot?: string
}

export async function submitContactForm(
  data: ContactPayload
): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[contact] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`contact:${ip}`)) {
    console.log("[contact] skip: rate-limited", ip)
    return { success: false, error: "Too many submissions. Please wait a minute." }
  }

  if (!data.name.trim() || !data.email.trim() || !data.company.trim()) {
    console.log("[contact] skip: missing required fields")
    return { success: false, error: "Name, email, and company are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    console.log("[contact] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  if (data.goals.length === 0) {
    console.log("[contact] skip: no goals selected")
    return { success: false, error: "Please select at least one goal." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: "Contact Form",
        pageUrl: "/contact-search-performance-marketing-agency",
        replyToEmail: data.email.trim(),
        fields: {
          Name: data.name.trim(),
          Email: data.email.trim(),
          Phone: data.phone.trim() || undefined,
          Company: data.company.trim(),
          Website: data.website.trim() || undefined,
          Offering: data.offering.trim() || undefined,
          Region: data.region || undefined,
          "Monthly Spend": data.spend || undefined,
          Timeline: data.timeline || undefined,
          Goals: data.goals.join(", "),
          "Desired Outcome": data.outcome.trim() || undefined,
          Role: data.role.trim() || undefined,
        },
      })
    } catch (err) {
      console.error("[contact] Email notification failed:", err instanceof Error ? err.message : String(err))
    }
  })

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch (err) {
    console.error("[contact] Supabase client init failed:", err)
    return {
      success: false,
      error: "Server configuration error. Please contact support.",
    }
  }

  try {
    const { error } = await supabase.from("contact_submissions").insert({
      goals: data.goals.join(", "),
      company: data.company.trim(),
      website: data.website.trim() || null,
      offering: data.offering.trim() || null,
      region: data.region || null,
      spend: data.spend || null,
      timeline: data.timeline || null,
      outcome: data.outcome.trim() || null,
      name: data.name.trim(),
      role: data.role.trim() || null,
      email: data.email.trim(),
      phone: data.phone.trim() || null,
    })

    if (error) {
      console.error("[contact] Supabase insert failed:", JSON.stringify({ message: error.message, code: error.code, details: error.details, hint: error.hint }))
      return {
        success: false,
        error: `Failed to save your submission. Please try again or email ${CONTACT_EMAIL}.`,
      }
    }

    return { success: true }
  } catch (err) {
    console.error("[contact] Unexpected error:", err instanceof Error ? err.stack ?? err.message : String(err))
    return {
      success: false,
      error: `Failed to save your submission. Please try again or email ${CONTACT_EMAIL}.`,
    }
  }
}
