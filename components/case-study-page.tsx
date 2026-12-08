import { SanityImage as Image } from '@/components/sanity-image'
import Link from 'next/link'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { urlFor } from '@/lib/sanity/client'
import { NewsletterForm } from '@/app/(main)/case-studies/newsletter-form'
import { ScrollReveal } from '@/components/scroll-reveal'
import { CaseStudySidebar, type SidebarHeading } from '@/components/case-study-sidebar'

const industryLabels: Record<string, string> = {
  bfsi: 'Finance',
  'ecommerce-retail': 'Ecommerce & Retail',
  healthcare: 'Healthcare',
  education: 'Education',
  'travel-tourism': 'Travel & Tourism',
  logistics: 'Logistics',
  'real-estate': 'Real Estate',
  saas: 'SaaS',
}

const EMOJI_RE = /[\p{Emoji_Presentation}\p{Extended_Pictographic}‍️]/gu

function stripEmoji(text: string): string {
  return text.replace(EMOJI_RE, '').trim()
}

function toSlug(text: string): string {
  return stripEmoji(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function getBlockText(block: any): string {
  return (block.children || []).map((c: any) => c.text || '').join('')
}

function extractHeadings(blocks: any[]): { text: string; style: string; slug: string }[] {
  if (!blocks) return []
  const seen = new Map<string, number>()
  return blocks
    .filter((b: any) => b.style === 'h2' || b.style === 'h3')
    .map((b: any) => {
      const text = getBlockText(b)
      let slug = toSlug(text)
      const count = seen.get(slug) || 0
      seen.set(slug, count + 1)
      if (count > 0) slug = `${slug}-${count}`
      return { text, style: b.style, slug }
    })
}

function buildPtComponents(headingMap: Map<string, string>): PortableTextComponents {
  return {
    block: {
      h2: ({ children, value }: any) => {
        const text = getBlockText(value)
        const id = headingMap.get(text)
        return <h2 id={id} style={{ scrollMarginTop: 80 }}>{children}</h2>
      },
      h3: ({ children, value }: any) => {
        const text = getBlockText(value)
        const id = headingMap.get(text)
        return <h3 id={id} style={{ scrollMarginTop: 80 }}>{children}</h3>
      },
    },
    types: {
      image: ({ value }: any) => {
        const url = urlFor(value).url()
        return (
          <figure style={{ margin: '32px 0' }}>
            <Image
              src={url}
              alt={value.alt || ''}
              width={1600}
              height={900}
              sizes="(max-width: 768px) 100vw, 720px"
              quality={90}
              style={{ width: '100%', borderRadius: 10, height: 'auto' }}
            />
          </figure>
        )
      },
    },
    marks: {
      link: ({ children, value }: any) => (
        <a href={value?.href} target="_blank" rel="noopener noreferrer" style={{ color: '#1A6AFF', textDecoration: 'underline', textUnderlineOffset: 2 }}>
          {children}
        </a>
      ),
    },
  }
}

interface CaseStudyPageProps {
  data: {
    clientName: string
    slug: string
    logo?: any
    coverImage?: any
    resultImages?: any[]
    industry?: string
    summary?: string
    challenge?: any[]
    solution?: any[]
    results?: { value: string; label: string }[]
    testimonial?: { quote: string; personName: string; personRole: string }
    relatedServices?: { title: string; slug: string; summary?: string }[]
    otherCaseStudies?: {
      _id: string
      clientName: string
      slug: string
      summary?: string
      coverImage?: any
    }[]
    publishedAt?: string
  }
}

export function CaseStudyPage({ data }: CaseStudyPageProps) {
  const allBlocks = [...(data.challenge || []), ...(data.solution || [])]
  const headings = extractHeadings(allBlocks)
  const headingMap = new Map(headings.map((h) => [h.text, h.slug]))
  const ptComponents = buildPtComponents(headingMap)

  const firstH2 = headings.findIndex((h) => h.style === 'h2')
  const mainHeadings = firstH2 === -1
    ? headings
    : headings.filter((h, i) => i < firstH2 || h.style === 'h2')

  let sidebarItems: SidebarHeading[] = mainHeadings.map((h) => ({
    label: stripEmoji(h.text),
    id: h.slug,
    level: 2,
  }))

  if (sidebarItems.length > 0 && sidebarItems[sidebarItems.length - 1].label.endsWith('?'))
    sidebarItems = sidebarItems.slice(0, -1)

  const usedSlugs = new Set(sidebarItems.map((s) => s.id))
  if (data.results?.length && !usedSlugs.has('results')) sidebarItems.push({ label: 'Results', id: 'results', level: 2 })
  if (data.testimonial?.quote && !usedSlugs.has('testimonial')) sidebarItems.push({ label: 'Testimonial', id: 'testimonial', level: 2 })

  const industryDisplay = data.industry
    ? industryLabels[data.industry] || data.industry
    : null

  return (
    <article>
      <section style={{ padding: '0 0 64px' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px' }}>

          {/* ── 1. Client Header (centered) ──────────────────── */}
          <div style={{ padding: '40px 0 0', textAlign: 'center' }}>
            {data.logo?.asset ? (
              <Image
                src={urlFor(data.logo).url()}
                alt={data.clientName}
                width={280}
                height={88}
                quality={90}
                style={{ objectFit: 'contain', margin: '0 auto', width: 140, height: 'auto' }}
              />
            ) : (
              <div
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: '#111111',
                }}
              >
                {data.clientName
                  .toUpperCase()
                  .split('')
                  .join(' ')}
              </div>
            )}
            {industryDisplay && (
              <div
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#8a8a86',
                  textTransform: 'uppercase',
                  marginTop: 2,
                }}
              >
                {industryDisplay}
              </div>
            )}
          </div>

          {/* ── 2. Hero Banner ────────────────────────────────── */}
          <div className="cs-detail-hero">
            <div style={{ flex: 1, minWidth: 280 }}>
              <h1
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(1.25rem, 2.4vw, 1.625rem)',
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: '-0.02em',
                  color: '#111111',
                  maxWidth: 420,
                }}
              >
                {data.summary || data.clientName}
              </h1>
            </div>
            <div
              style={{
                flex: 1,
                minWidth: 220,
                display: 'flex',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              {data.coverImage?.asset ? (
                <Image
                  src={urlFor(data.coverImage).url()}
                  alt={data.clientName}
                  width={800}
                  height={440}
                  sizes="(max-width: 767px) 100vw, 400px"
                  quality={90}
                  style={{ borderRadius: 12, objectFit: 'cover', maxWidth: '100%', height: 'auto' }}
                  priority
                />
              ) : (
                <div
                  style={{
                    width: 200,
                    height: 160,
                    background: '#e4e4e4',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#8a8a86',
                    }}
                  >
                    {data.clientName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* ── 3. Sidebar + Content ─────────────────────────── */}
          <div className="cs-detail-body">
            <aside className="cs-detail-sidebar">
              <CaseStudySidebar items={sidebarItems} />
              <div style={{ display: 'flex', gap: 10 }}>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    border: '1px solid #e4e4e4',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    color: '#8a8a86',
                  }}
                >
                  &#9743;
                </span>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    border: '1px solid #e4e4e4',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    color: '#8a8a86',
                  }}
                >
                  &#128279;
                </span>
              </div>
            </aside>

            <div style={{ flex: 1, minWidth: 0 }}>
              {/* Challenge */}
              {data.challenge && (
                <div style={{ marginBottom: 8 }}>
                  <div className="cs-rich-text">
                    {Array.isArray(data.challenge) ? (
                      <PortableText value={data.challenge} components={ptComponents} />
                    ) : (
                      <div style={{ whiteSpace: 'pre-line' }}>
                        {String(data.challenge)}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Solution */}
              {data.solution && (
                <div style={{ marginBottom: 8 }}>
                  <div className="cs-rich-text">
                    <PortableText value={data.solution} components={ptComponents} />
                  </div>
                </div>
              )}

              {/* Results (metric cards) */}
              {data.results && data.results.length > 0 && (
                <div id="results" style={{ marginTop: 28, marginBottom: 8, scrollMarginTop: 80 }}>
                  <h4 className="cs-section-heading" style={{ marginTop: 0 }}>Results</h4>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                      gap: 16,
                    }}
                  >
                    {data.results.map((stat, i) => (
                      <div
                        key={i}
                        className="hh-card-hover"
                        style={{
                          border: '1px solid #e4e4e4',
                          borderRadius: 12,
                          padding: '20px 18px',
                        }}
                      >
                        <p
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontSize: 26,
                            fontWeight: 700,
                            color: '#1A6AFF',
                            marginBottom: 4,
                          }}
                        >
                          {stat.value}
                        </p>
                        <p
                          style={{
                            fontFamily: 'Poppins, sans-serif',
                            fontSize: 13,
                            color: '#5c5c5c',
                            lineHeight: 1.4,
                          }}
                        >
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Result images */}
              {data.resultImages && data.resultImages.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${Math.min(data.resultImages.length, 3)}, 1fr)`,
                    gap: 16,
                    marginTop: 24,
                    marginBottom: 8,
                  }}
                >
                  {data.resultImages.map((img, i) =>
                    img?.asset ? (
                      <Image
                        key={i}
                        src={urlFor(img).url()}
                        alt={`${data.clientName} result ${i + 1}`}
                        width={800}
                        height={520}
                        sizes="(max-width: 767px) 100vw, 400px"
                        quality={90}
                        style={{
                          width: '100%',
                          height: 'auto',
                          borderRadius: 10,
                          border: '1px solid #e4e4e4',
                        }}
                      />
                    ) : null,
                  )}
                </div>
              )}

              {/* Testimonial */}
              {data.testimonial?.quote && (
                <div id="testimonial" style={{ marginTop: 28, marginBottom: 8, scrollMarginTop: 80 }}>
                  <div
                    style={{
                      background: '#f5f5f4',
                      borderRadius: 12,
                      padding: 28,
                    }}
                  >
                    <blockquote
                      style={{
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: 16,
                        fontStyle: 'italic',
                        color: '#5c5c5c',
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      &ldquo;{data.testimonial.quote}&rdquo;
                    </blockquote>
                    <p
                      style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 600,
                        color: '#111111',
                        marginTop: 14,
                        fontSize: 14,
                      }}
                    >
                      {data.testimonial.personName}
                    </p>
                    {data.testimonial.personRole && (
                      <p
                        style={{
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: 13,
                          color: '#8a8a86',
                        }}
                      >
                        {data.testimonial.personRole}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── 4. Related Case Studies ───────────────────────── */}
          {data.otherCaseStudies && data.otherCaseStudies.length > 0 && (
            <ScrollReveal>
              <h2
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(1.25rem, 2.2vw, 1.5rem)',
                  fontWeight: 700,
                  color: '#111111',
                  letterSpacing: '-0.02em',
                  marginTop: 64,
                  marginBottom: 24,
                }}
              >
                Related Case Studies
              </h2>
              <div className="cs-detail-related-grid">
                {data.otherCaseStudies.map((cs) => {
                  const validSlug = cs.slug && !/\s/.test(cs.slug)
                  const card = (
                    <>
                      <div
                        style={{
                          aspectRatio: '16 / 9',
                          background: '#f5f5f4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                        }}
                      >
                        {cs.coverImage?.asset ? (
                          <Image
                            src={urlFor(cs.coverImage).url()}
                            alt={cs.clientName}
                            width={1200}
                            height={675}
                            sizes="(max-width: 767px) 100vw, 33vw"
                            quality={90}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <span
                            style={{
                              fontFamily: 'Montserrat, sans-serif',
                              fontSize: 11,
                              fontWeight: 700,
                              color: '#8a8a86',
                              letterSpacing: '0.04em',
                            }}
                          >
                            {cs.clientName.toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div style={{ padding: '16px 18px' }}>
                        <h3
                          style={{
                            fontFamily: 'Montserrat, sans-serif',
                            fontSize: 14,
                            fontWeight: 700,
                            color: '#111111',
                            lineHeight: 1.35,
                            letterSpacing: '-0.02em',
                            marginBottom: 6,
                          }}
                        >
                          {cs.summary || cs.clientName}
                        </h3>
                        <p
                          style={{
                            fontFamily: 'Poppins, sans-serif',
                            fontSize: 12.5,
                            color: '#5c5c5c',
                            margin: 0,
                          }}
                        >
                          {cs.clientName}
                        </p>
                      </div>
                    </>
                  )
                  return validSlug ? (
                    <Link
                      key={cs._id}
                      href={`/${cs.slug}`}
                      className="cs-detail-related-card hh-card-hover"
                    >
                      {card}
                    </Link>
                  ) : (
                    <div
                      key={cs._id}
                      className="cs-detail-related-card hh-card-hover"
                    >
                      {card}
                    </div>
                  )
                })}
              </div>
            </ScrollReveal>
          )}

          {/* ── 5. Newsletter CTA ────────────────────────────── */}
          <div
            style={{
              background: '#111111',
              borderRadius: 20,
              padding: '56px 40px',
              textAlign: 'center',
              marginTop: 56,
            }}
            className="cs-detail-newsletter"
          >
            <h2
              style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: 'clamp(1.3rem, 2.6vw, 1.75rem)',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-0.02em',
                marginBottom: 12,
              }}
            >
              Stay Updated
            </h2>
            <p
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: 14.5,
                color: '#b7bcc4',
                maxWidth: 480,
                marginLeft: 'auto',
                marginRight: 'auto',
                marginBottom: 14,
                lineHeight: 1.55,
              }}
            >
              Get the latest SEO experiments, AI search notes, and growth
              frameworks delivered to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* ── Section headings (Challenge / Solution / Results) ── */
            .cs-section-heading {
              font-family: Montserrat, sans-serif;
              font-size: 15px;
              font-weight: 700;
              color: #111111;
              letter-spacing: -0.02em;
              margin-top: 28px;
              margin-bottom: 16px;
            }

            /* ── Rich-text typography for portable-text blocks ── */
            .cs-rich-text {
              font-family: Poppins, sans-serif;
              font-size: 14.5px;
              color: #111111;
              line-height: 1.7;
              min-width: 0;
              max-width: 100%;
              overflow-wrap: anywhere;
              word-break: break-word;
            }
            .cs-rich-text > div {
              min-width: 0;
              max-width: 100%;
              overflow-wrap: anywhere;
              word-break: break-word;
            }
            .cs-rich-text p {
              margin-bottom: 16px;
            }
            .cs-rich-text h2,
            .cs-rich-text h3 {
              font-family: Montserrat, sans-serif;
              font-weight: 700;
              font-size: 1.125rem;
              color: #111111;
              letter-spacing: -0.02em;
              margin-top: 28px;
              margin-bottom: 10px;
              line-height: 1.35;
            }
            .cs-rich-text h4 {
              font-family: Montserrat, sans-serif;
              font-weight: 700;
              font-size: 1rem;
              color: #111111;
              letter-spacing: -0.02em;
              margin-top: 24px;
              margin-bottom: 8px;
              line-height: 1.35;
            }
            /* Bold-only paragraphs used as sub-headings */
            .cs-rich-text p > strong:only-child {
              display: block;
              font-family: Montserrat, sans-serif;
              font-size: 1rem;
              letter-spacing: -0.02em;
              margin-top: 20px;
              margin-bottom: 2px;
            }
            .cs-rich-text ul,
            .cs-rich-text ol {
              margin: 12px 0 16px;
              padding-left: 1.25rem;
            }
            .cs-rich-text ul { list-style: disc; }
            .cs-rich-text ol { list-style: decimal; }
            .cs-rich-text li {
              margin-bottom: 8px;
            }
            .cs-rich-text li > ul,
            .cs-rich-text li > ol {
              margin-top: 6px;
              margin-bottom: 0;
            }
            .cs-rich-text blockquote {
              border-left: 3px solid #e4e4e4;
              padding-left: 16px;
              margin: 20px 0;
              color: #5c5c5c;
              font-style: italic;
            }
            .cs-rich-text a {
              color: #1A6AFF;
              text-decoration: underline;
              text-underline-offset: 2px;
            }
            .cs-rich-text img {
              max-width: 100%;
              height: auto;
              border-radius: 10px;
            }
            /* First child: no extra top margin */
            .cs-rich-text > div > :first-child,
            .cs-rich-text > :first-child {
              margin-top: 0;
            }

            .cs-detail-hero {
              background: #f5f5f4;
              border-radius: 20px;
              padding: 44px;
              display: flex;
              align-items: center;
              gap: 24px;
              margin-top: 28px;
              flex-wrap: wrap;
            }
            .cs-detail-body {
              display: flex;
              gap: 48px;
              margin-top: 40px;
              align-items: flex-start;
            }
            .cs-detail-sidebar {
              width: 190px;
              flex-shrink: 0;
              position: sticky;
              top: 24px;
            }
            .cs-detail-related-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 20px;
            }
            .cs-detail-related-card {
              border: 1px solid #e4e4e4;
              border-radius: 16px;
              overflow: hidden;
              display: flex;
              flex-direction: column;
              text-decoration: none;
              color: inherit;
            }
            @media (max-width: 860px) {
              .cs-detail-body { flex-direction: column; }
              .cs-detail-sidebar {
                position: static;
                width: 100%;
                display: flex;
                gap: 32px;
                align-items: flex-start;
              }
              .cs-detail-related-grid { grid-template-columns: repeat(2, 1fr); }
            }
            @media (max-width: 560px) {
              .cs-detail-related-grid { grid-template-columns: 1fr; }
              .cs-detail-hero { padding: 28px; }
              .cs-detail-newsletter { padding: 40px 22px !important; }
            }
            @media (max-width: 374px) {
              .cs-detail-hero { padding: 20px; }
              .cs-detail-newsletter { padding: 32px 16px !important; }
              .cs-detail-related-grid { gap: 14px; }
            }
          `,
        }}
      />
    </article>
  )
}
