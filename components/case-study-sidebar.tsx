'use client'

import { useEffect, useRef, useState } from 'react'

export interface SidebarHeading {
  label: string
  id: string
  level: number
}

interface CaseStudySidebarProps {
  items: SidebarHeading[]
}

export function CaseStudySidebar({ items }: CaseStudySidebarProps) {
  const [activeId, setActiveId] = useState<string>('')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (items.length === 0) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 },
    )

    for (const item of items) {
      const el = document.getElementById(item.id)
      if (el) observerRef.current.observe(el)
    }

    return () => observerRef.current?.disconnect()
  }, [items])

  if (items.length === 0) return null

  return (
    <>
      <div
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 11,
          fontWeight: 700,
          color: '#8a8a86',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 12,
        }}
      >
        In this article
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0' }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: 10, paddingLeft: item.level === 3 ? 12 : 0 }}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: 13,
                fontWeight: 600,
                color: activeId === item.id ? '#1A6AFF' : '#5c5c5c',
                textDecoration: 'none',
                transition: 'color 0.15s',
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
