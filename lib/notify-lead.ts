import "server-only"

import { Resend } from "resend"

const DEFAULT_RECIPIENTS = "sankalp@highhorse.in,contact@highhorse.in,aman@highhorse.in"

function getRecipients(): string[] {
  return (process.env.NOTIFY_EMAILS || DEFAULT_RECIPIENTS)
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean)
}

function esc(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function istTimestamp(): string {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  })
}

export interface LeadNotification {
  formName: string
  pageUrl?: string
  fields: Record<string, string | undefined | null>
  utm?: Record<string, string | undefined | null>
  replyToEmail?: string
}

export async function notifyLead(data: LeadNotification) {
  console.log("[notify-lead] start", { form: data.formName, page: data.pageUrl })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("[notify-lead] RESEND_API_KEY is not set — email will NOT be sent. Add it to .env.local or Vercel env vars.")
    throw new Error("RESEND_API_KEY is not configured")
  }

  const recipients = getRecipients()
  if (recipients.length === 0) {
    console.warn("[notify-lead] No recipients configured (NOTIFY_EMAILS is empty and no defaults)")
    return
  }

  if (!process.env.NOTIFY_EMAILS) {
    console.warn("[notify-lead] NOTIFY_EMAILS env var not set — using hardcoded defaults:", recipients.join(", "))
  }

  const pagePath = data.pageUrl
    ? data.pageUrl.replace(/^https?:\/\/[^/]+/, "")
    : "(unknown)"

  const subject = `New lead: ${data.formName} | ${pagePath}`

  const rows: [string, string][] = []
  for (const [k, v] of Object.entries(data.fields)) {
    if (v != null && v !== "") rows.push([k, v])
  }
  rows.push(["Page URL", data.pageUrl || "(unknown)"])
  rows.push(["Form", data.formName])

  if (data.utm) {
    for (const [k, v] of Object.entries(data.utm)) {
      if (v) rows.push([`UTM ${k.replace("utm_", "")}`, v])
    }
  }

  rows.push(["Submitted (IST)", istTimestamp()])

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #eee;font-weight:600;color:#333;white-space:nowrap;vertical-align:top">${esc(label)}</td><td style="padding:10px 14px;border-bottom:1px solid #eee;color:#555">${esc(value)}</td></tr>`
    )
    .join("")

  const html = `
<div style="max-width:600px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#333">
  <div style="background:#1A6AFF;color:#fff;padding:18px 24px;border-radius:8px 8px 0 0">
    <strong style="font-size:16px">${esc(data.formName)}</strong>
  </div>
  <table cellpadding="0" cellspacing="0" style="width:100%;border:1px solid #eee;border-top:none;border-collapse:collapse">
    ${tableRows}
  </table>
  <div style="padding:16px 24px;font-size:12px;color:#999;border:1px solid #eee;border-top:none;border-radius:0 0 8px 8px">
    High Horse Lead Notification
  </div>
</div>`.trim()

  const resend = new Resend(apiKey)

  const fromAddress = process.env.RESEND_FROM || "High Horse <notifications@highhorse.in>"

  const payload: Parameters<typeof resend.emails.send>[0] = {
    from: fromAddress,
    to: recipients,
    subject,
    html,
  }
  if (data.replyToEmail) {
    payload.replyTo = data.replyToEmail
  }

  console.log("[notify-lead] Sending to:", recipients.join(", "))
  console.log("[notify-lead] From:", fromAddress)
  console.log("[notify-lead] Subject:", payload.subject)

  const { data: result, error } = await resend.emails.send(payload)

  if (error) {
    console.error("[notify-lead] Resend error:", JSON.stringify(error))
    throw new Error(`Resend send failed: ${error.message}`)
  }

  console.log("[notify-lead] Sent OK, id:", result?.id)
  return result
}
