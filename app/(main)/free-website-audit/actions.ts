"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { CONTACT_EMAIL } from "@/lib/constants"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"

interface AuditPayload {
  email: string
  websiteUrl: string
  honeypot?: string
}

export async function submitAuditRequest(
  data: AuditPayload
): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[audit] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`audit:${ip}`)) {
    console.log("[audit] skip: rate-limited", ip)
    return { success: false, error: "Too many requests. Please wait a minute." }
  }

  if (!data.email.trim() || !data.websiteUrl.trim()) {
    console.log("[audit] skip: missing required fields")
    return { success: false, error: "Email and website URL are required." }
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) {
    console.log("[audit] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: "Free Website Audit",
        pageUrl: "/free-website-audit",
        replyToEmail: data.email.trim(),
        fields: {
          Email: data.email.trim(),
          "Website URL": data.websiteUrl.trim(),
        },
      })
    } catch (err) {
      console.error("[audit] Email notification failed:", err instanceof Error ? err.message : String(err))
    }
  })

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch (err) {
    console.error("[audit] Supabase client init failed:", err)
    return {
      success: false,
      error: "Server configuration error. Please contact support.",
    }
  }

  try {
    const { error } = await supabase.from("website_audit_requests").insert({
      email: data.email.trim(),
      website_url: data.websiteUrl.trim(),
    })

    if (error) {
      console.error("[audit] Supabase insert failed:", JSON.stringify({ message: error.message, code: error.code, details: error.details, hint: error.hint }))
      return {
        success: false,
        error: `Failed to save your request. Please try again or email ${CONTACT_EMAIL}.`,
      }
    }

    return { success: true }
  } catch (err) {
    console.error("[audit] Unexpected error:", err instanceof Error ? err.stack ?? err.message : String(err))
    return {
      success: false,
      error: `Failed to save your request. Please try again or email ${CONTACT_EMAIL}.`,
    }
  }
}
