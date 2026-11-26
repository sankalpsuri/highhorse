'use client'

import { useState } from 'react'

interface Step {
  _key?: string
  title: string
  body: string
}

export function LocationStepCarousel({ steps }: { steps: Step[] }) {
  const [idx, setIdx] = useState(0)
  const total = steps.length
  const step = steps[idx]

  const prev = () => setIdx((i) => (i - 1 + total) % total)
  const next = () => setIdx((i) => (i + 1) % total)

  return (
    <div style={{ flex: '1 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(14px, 2.5vw, 28px)' }}>
        <button
          onClick={prev}
          aria-label="Previous step"
          style={{
            width: 46, height: 46, borderRadius: '50%', border: '1px solid #0A0A0C',
            background: '#fff', color: '#0A0A0C', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5 M11 6l-6 6 6 6" /></svg>
        </button>

        <div style={{ flex: 1, minWidth: 0, minHeight: 230, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {step && (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 14, animation: 'hhrise .35s ease both' }}>
              <div style={{ font: "600 12px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF' }}>
                Step {idx + 1} of {total}
              </div>
              <h3 style={{ font: "700 clamp(20px, 2vw, 26px)/1.25 'Montserrat', sans-serif", margin: 0, color: '#0A0A0C', textWrap: 'pretty' as any }}>
                {step.title}
              </h3>
              <p style={{ font: "400 15.5px/1.7 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>
                {step.body}
              </p>
              <a
                href="/contact-search-performance-marketing-agency"
                style={{
                  alignSelf: 'flex-start', marginTop: 6,
                  font: "500 14px 'Poppins', sans-serif", color: '#0A0A0C',
                  border: '1px solid #0A0A0C', padding: '10px 20px', borderRadius: 100,
                }}
              >
                Know More
              </a>
            </div>
          )}
        </div>

        <button
          onClick={next}
          aria-label="Next step"
          style={{
            width: 46, height: 46, borderRadius: '50%', border: '1px solid #0A0A0C',
            background: '#fff', color: '#0A0A0C', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        {steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to step ${i + 1}`}
            style={{
              height: 8,
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              borderRadius: 100,
              transition: 'width .25s, background .25s',
              width: i === idx ? 28 : 8,
              background: i === idx ? '#1A6AFF' : '#D4D4D2',
            }}
          />
        ))}
      </div>
    </div>
  )
}
