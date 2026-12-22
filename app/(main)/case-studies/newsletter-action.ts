"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { getSupabaseServer } from "@/lib/supabase/server"
import { notifyLead } from "@/lib/notify-lead"
import { isRateLimited } from "@/lib/rate-limit"

export async function submitNewsletter(data: {
  email: string
  honeypot?: string
}): Promise<{ success: boolean; error?: string }> {
  if (data.honeypot) {
    console.log("[newsletter] skip: honeypot filled")
    return { success: true }
  }

  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (isRateLimited(`newsletter:${ip}`)) {
    console.log("[newsletter] skip: rate-limited", ip)
    return { success: false, error: "Too many requests. Please wait a minute." }
  }

  const email = (data.email || "").trim()
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    console.log("[newsletter] skip: invalid email")
    return { success: false, error: "Please enter a valid email address." }
  }

  after(async () => {
    try {
      await notifyLead({
        formName: "Newsletter Subscription",
        pageUrl: "/case-studies",
        replyToEmail: email,
        fields: { Email: email },
      })
    } catch (err) {
      console.error(
        "[newsletter] Email notification failed:",
        err instanceof Error ? err.message : String(err)
      )
    }
  })

  let supabase
  try {
    supabase = getSupabaseServer()
  } catch {
    console.error("[newsletter] Supabase client init failed")
    return { success: false, error: "Server error. Please try again." }
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from("newsletter_subscribers")
      .upsert({ email }, { onConflict: "email" })

    if (error) {
      console.error("[newsletter] Supabase upsert error:", JSON.stringify(error))
      return { success: false, error: "Failed to subscribe. Please try again." }
    }

    return { success: true }
  } catch (err) {
    console.error(
      "[newsletter] Unexpected:",
      err instanceof Error ? err.message : String(err)
    )
    return { success: false, error: "Something went wrong. Please try again." }
  }
}
