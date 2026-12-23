import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const DEFAULT_RECIPIENTS = "sankalp@highhorse.in,contact@highhorse.in,aman@highhorse.in"

function getRecipients(): string[] {
  return (process.env.NOTIFY_EMAILS || DEFAULT_RECIPIENTS)
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean)
}

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret")
  const expectedSecret = process.env.EMAIL_HEALTH_SECRET

  if (!expectedSecret) {
    return NextResponse.json(
      { error: "EMAIL_HEALTH_SECRET env var not configured on the server" },
      { status: 503 },
    )
  }

  if (secret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const hasApiKey = !!process.env.RESEND_API_KEY
  const recipients = getRecipients()
  const fromAddress = process.env.RESEND_FROM || "High Horse <notifications@highhorse.in>"
  const sendTest = req.nextUrl.searchParams.get("send") === "true"

  const result: Record<string, unknown> = {
    RESEND_API_KEY_SET: hasApiKey,
    NOTIFY_EMAILS_SET: !!process.env.NOTIFY_EMAILS,
    RESEND_FROM_SET: !!process.env.RESEND_FROM,
    recipients,
    from: fromAddress,
    env: process.env.VERCEL_ENV || process.env.NODE_ENV || "unknown",
  }

  if (sendTest && hasApiKey) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const { data, error } = await resend.emails.send({
        from: fromAddress,
        to: ["contact@highhorse.in"],
        subject: "[Health Check] Email diagnostic test",
        html: `<p>This is a diagnostic test email sent from <strong>/api/email-health</strong> at ${new Date().toISOString()}.</p><p>If you see this, Resend is working on this environment (<code>${process.env.VERCEL_ENV || "local"}</code>).</p>`,
      })

      if (error) {
        result.testResult = "FAILED"
        result.testError = error.message
      } else {
        result.testResult = "OK"
        result.testEmailId = data?.id
      }
    } catch (err) {
      result.testResult = "EXCEPTION"
      result.testError = err instanceof Error ? err.message : String(err)
    }
  } else if (sendTest && !hasApiKey) {
    result.testResult = "SKIPPED"
    result.testError = "RESEND_API_KEY is not set"
  }

  return NextResponse.json(result)
}
