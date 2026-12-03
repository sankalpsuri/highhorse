'use client'

import { useState, useRef, useEffect } from 'react'
import { SanityImage as Image } from '@/components/sanity-image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'

const categoryLabels: Record<string, string> = {
  ai: 'AI',
  seo: 'SEO',
  ecommerce: 'Ecommerce',
  'social-media': 'Social Media',
  'b2b-sales': 'B2B Sales',
  analytics: 'Analytics',
  geo: 'GEO',
}

interface BlogListItem {
  _id: string
  title: string
  slug: string
  mainImage?: any
  categories?: string[]
  publishedAt?: string
  excerpt?: string
  bodyExcerpt?: string
  author?: { name: string; image?: any }
}

export function BlogGrid({ posts }: { posts: BlogListItem[] }) {
  const [selected, setSelected] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const filtered = selected
    ? posts.filter((p) => p.categories?.includes(selected))
    : posts

  const activeCategories = Array.from(
    new Set(posts.flatMap((p) => p.categories || [])),
  )

  return (
    <section style={{ padding: '56px 0' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 24,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <h2
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 24,
              fontWeight: 700,
              color: '#111111',
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            Latest articles
          </h2>

          {activeCategories.length > 0 && (
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                style={{
                  background: '#111111',
                  color: '#fff',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                {selected ? categoryLabels[selected] || selected : 'All'}
                <span style={{ fontSize: 10 }}>&#9662;</span>
              </button>

              {open && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 6px)',
                    background: '#ffffff',
                    border: '1px solid #e4e4e4',
                    borderRadius: 12,
                    padding: '6px 0',
                    minWidth: 180,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                    zIndex: 10,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => { setSelected(null); setOpen(false) }}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 16px',
                      background: selected === null ? '#f5f5f4' : 'transparent',
                      border: 'none',
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: 13,
                      fontWeight: selected === null ? 700 : 400,
                      color: '#111111',
                      cursor: 'pointer',
                    }}
                  >
                    All
                  </button>
                  {activeCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setSelected(cat); setOpen(false) }}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        padding: '8px 16px',
                        background: selected === cat ? '#f5f5f4' : 'transparent',
                        border: 'none',
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: 13,
                        fontWeight: selected === cat ? 700 : 400,
                        color: '#111111',
                        cursor: 'pointer',
                      }}
                    >
                      {categoryLabels[cat] || cat}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <p
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 14.5,
              color: '#8a8a86',
              padding: '40px 0',
              textAlign: 'center',
            }}
          >
            {posts.length === 0
              ? 'No articles yet. New content is on the way — check back soon.'
              : 'No articles in this category yet.'}
          </p>
        ) : (
          <div className="blog-article-grid">
            {filtered.map((post) => {
              const href = `/blog/${post.slug}`
              const authorName = post.author?.name || 'High Horse'
              return (
                <div key={post._id} className="blog-card hh-card-hover">
                  {/* 1. Cover image */}
                  <Link href={href} style={{ textDecoration: 'none', display: 'block' }}>
                    <div
                      style={{
                        position: 'relative',
                        aspectRatio: '16 / 9',
                        borderRadius: 12,
                        marginBottom: 12,
                        background: '#f5f5f4',
                        overflow: 'hidden',
                      }}
                    >
                      {post.mainImage?.asset ? (
                        <Image
                          src={urlFor(post.mainImage).url()}
                          alt={post.mainImage.alt || post.title}
                          fill
                          sizes="(max-width: 560px) calc(100vw - 48px), (max-width: 860px) calc(50vw - 37px), 347px"
                          style={{ objectFit: 'cover' }}
                          quality={90}
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: 'Montserrat, sans-serif',
                              fontSize: 11,
                              fontWeight: 700,
                              color: '#8a8a86',
                            }}
                          >
                            HIGH HORSE
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* 2. Category pill */}
                  {post.categories && post.categories.length > 0 && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignSelf: 'flex-start',
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: 12,
                        fontWeight: 500,
                        color: '#1A6AFF',
                        background: '#eaf1ff',
                        padding: '4px 12px',
                        borderRadius: 999,
                        marginBottom: 12,
                      }}
                    >
                      {categoryLabels[post.categories[0]] || post.categories[0]}
                    </span>
                  )}

                  {/* 3. Heading (max 3 lines) */}
                  <Link href={href} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 className="blog-card-title">
                      {post.title}
                    </h3>
                  </Link>

                  {/* 5. Author + date */}
                  <div
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: 12,
                      color: '#8a8a86',
                      marginBottom: 12,
                    }}
                  >
                    <span style={{ marginRight: 14 }}>{authorName}</span>
                    {post.publishedAt && (
                      <span>
                        {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    )}
                  </div>

                  {/* 6. Read More */}
                  <Link
                    href={href}
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: 13,
                      fontWeight: 700,
                      color: '#1A6AFF',
                      textDecoration: 'none',
                    }}
                  >
                    Read More
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .blog-article-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 24px 26px;
            }
            .blog-card {
              display: flex;
              flex-direction: column;
            }
            .blog-card-title {
              font-family: Montserrat, sans-serif;
              font-size: 15px;
              font-weight: 700;
              line-height: 1.35;
              letter-spacing: -0.02em;
              color: #111111;
              margin-bottom: 12px;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            @media (max-width: 860px) {
              .blog-article-grid { grid-template-columns: repeat(2, 1fr); }
            }
            @media (max-width: 560px) {
              .blog-article-grid { grid-template-columns: 1fr; }
            }
            @media (max-width: 374px) {
              .blog-article-grid { gap: 20px 0; }
            }
          `,
        }}
      />
    </section>
  )
}
