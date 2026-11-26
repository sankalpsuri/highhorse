'use client'

import { useState } from 'react'

interface FaqItem {
  _key?: string
  question: string
  answer: string
}

export function LocationFaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <div style={{ flex: '1.5 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {faqs.map((f, i) => {
        const open = openIdx === i
        return (
          <div
            key={f._key || i}
            style={{
              background: '#fff',
              border: `1px solid ${open ? '#1A6AFF' : '#E4E4E4'}`,
              borderRadius: 16,
              overflow: 'hidden',
              transition: 'border-color .2s, box-shadow .2s',
              ...(open ? { boxShadow: '0 0 0 3px rgba(26,106,255,0.14), 0 14px 30px rgba(10,10,12,0.06)' } : {}),
            }}
          >
            <button
              onClick={() => setOpenIdx(open ? null : i)}
              style={{
                width: '100%',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '20px 22px 20px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <span style={{ font: "600 16px/1.45 'Montserrat', sans-serif", color: '#0A0A0C' }}>
                {f.question}
              </span>
              <span
                style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  font: "400 20px/1 'Poppins', sans-serif",
                  transition: 'transform .25s, background .2s, color .2s',
                  transform: open ? 'rotate(45deg)' : 'none',
                  background: open ? '#1A6AFF' : '#F5F5F4',
                  color: open ? '#fff' : '#0A0A0C',
                }}
              >
                +
              </span>
            </button>
            {open && (
              <p style={{
                font: "400 15px/1.7 'Poppins', sans-serif",
                color: '#55555A',
                margin: 0,
                padding: '0 60px 22px 24px',
                textWrap: 'pretty' as any,
                animation: 'hhrise .3s ease both',
              }}>
                {f.answer}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
