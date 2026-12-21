'use client'

import { useState, useTransition, useRef } from 'react'
import { submitLocationLead } from '@/app/(main)/actions/submit-location-lead'

interface LocationHeroFormProps {
  buttonText?: string
  source: string
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  font: "400 15px 'Poppins', sans-serif",
  color: '#0A0A0C',
  background: '#fff',
  border: '1px solid #D4D4D2',
  borderRadius: 8,
  padding: '13px 14px',
  outline: 'none',
  transition: 'border-color .15s, box-shadow .15s',
}

const labelStyle: React.CSSProperties = {
  font: "500 14px 'Poppins', sans-serif",
  color: '#0A0A0C',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
}

export function LocationHeroForm({ buttonText = 'Book a Strategy Call', source }: LocationHeroFormProps) {
  const [isPending, startTransition] = useTransition()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const hpRef = useRef('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const form = e.currentTarget
    const fd = new FormData(form)

    startTransition(async () => {
      const result = await submitLocationLead({
        name: fd.get('name') as string,
        email: fd.get('email') as string,
        phone: fd.get('phone') as string,
        website_url: fd.get('website_url') as string,
        source,
        honeypot: hpRef.current,
      })
      if (result.success) {
        setSubmitted(true)
      } else {
        setError(result.error || 'Something went wrong.')
      }
    })
  }

  if (submitted) {
    return (
      <div style={{
        background: '#fff',
        color: '#0A0A0C',
        borderRadius: 22,
        padding: 'clamp(24px, 3vw, 36px)',
        boxShadow: '0 40px 80px rgba(0,0,0,0.45)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        minHeight: 340,
        textAlign: 'center',
      }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1A6AFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <h3 style={{ font: "700 22px 'Montserrat', sans-serif", margin: 0 }}>Thank You</h3>
        <p style={{ font: "400 15px/1.6 'Poppins', sans-serif", color: '#55555A', margin: 0 }}>
          We&apos;ve received your details. Our team will reach out within 24 hours.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: '#fff',
        color: '#0A0A0C',
        borderRadius: 22,
        padding: 'clamp(24px, 3vw, 36px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        boxShadow: '0 40px 80px rgba(0,0,0,0.45)',
      }}
    >
      <div style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }} aria-hidden="true">
        <input type="text" name="address" tabIndex={-1} autoComplete="off" onChange={(e) => { hpRef.current = e.target.value }} />
      </div>
      <label style={labelStyle}>
        <span>Name <span style={{ color: '#E5484D' }}>*</span></span>
        <input name="name" type="text" required autoComplete="name" style={inputStyle} />
      </label>

      <label style={labelStyle}>
        <span>Email <span style={{ color: '#E5484D' }}>*</span></span>
        <input name="email" type="email" required autoComplete="email" style={inputStyle} />
      </label>

      <label style={labelStyle}>
        <span>Phone <span style={{ color: '#E5484D' }}>*</span></span>
        <div style={{
          display: 'flex',
          alignItems: 'stretch',
          border: '1px solid #D4D4D2',
          borderRadius: 8,
          overflow: 'hidden',
          background: '#fff',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 12px',
            borderRight: '1px solid #E4E4E4',
            background: '#FAFAF9',
            flexShrink: 0,
          }}>
            <div style={{
              width: 20, height: 14, borderRadius: 2, overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.08)',
            }}>
              <div style={{ flex: 1, background: '#FF9933' }} />
              <div style={{ flex: 1, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 4, height: 4, borderRadius: '50%', border: '1px solid #000080' }} />
              </div>
              <div style={{ flex: 1, background: '#138808' }} />
            </div>
            <span style={{ font: "500 14px 'Poppins', sans-serif", color: '#0A0A0C' }}>+91</span>
          </div>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9 +\-]{7,15}"
            style={{
              flex: 1,
              minWidth: 0,
              font: "400 15px 'Poppins', sans-serif",
              color: '#0A0A0C',
              border: 'none',
              padding: '13px 14px',
              outline: 'none',
              background: 'transparent',
            }}
          />
        </div>
      </label>

      <label style={labelStyle}>
        <span>Website URL <span style={{ color: '#E5484D' }}>*</span></span>
        <input name="website_url" type="text" required placeholder="yourwebsite.com" style={inputStyle} />
      </label>

      {error && (
        <p style={{ font: "400 14px 'Poppins', sans-serif", color: '#E5484D', margin: 0 }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        style={{
          marginTop: 6,
          font: "600 15px 'Montserrat', sans-serif",
          background: isPending ? '#555' : '#0A0A0C',
          color: '#fff',
          border: 'none',
          cursor: isPending ? 'wait' : 'pointer',
          padding: '16px 28px',
          borderRadius: 100,
          transition: 'transform .18s, background .18s, box-shadow .18s',
        }}
      >
        {isPending ? 'Submitting...' : buttonText}
      </button>
    </form>
  )
}
