import Link from 'next/link'
import { SanityImage as Image } from '@/components/sanity-image'
import { urlFor } from '@/lib/sanity/client'
import { SectionHeader } from '@/components/section-header'

interface PortfolioItem {
  _key?: string
  tag?: string
  title?: string
  description?: string
  image?: any
  link?: string
}

interface PortfolioShowcaseSectionProps {
  eyebrow?: string
  heading?: string
  subtext?: string
  headerLayout?: string
  background?: string
  items?: PortfolioItem[]
}

const sectionEyebrowStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 600,
  fontSize: '11.5px',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: '#1A6AFF',
}

export function PortfolioShowcaseSection({ eyebrow, heading, subtext, headerLayout, background, items }: PortfolioShowcaseSectionProps) {
  const isWhite = background === 'white'
  return (
    <section style={{ background: isWhite ? '#FFFFFF' : '#F5F5F4', borderTop: isWhite ? 'none' : '1px solid #E4E4E4', borderBottom: isWhite ? 'none' : '1px solid #E4E4E4' }}>
      <div className="rsp-section">
        <SectionHeader
          layout={headerLayout === 'split' ? 'split' : 'stacked'}
          eyebrow={eyebrow ? <span style={sectionEyebrowStyle}>{eyebrow}</span> : undefined}
          heading={heading ? (
            <h2 style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(1.8rem, 2.6vw, 2.5rem)',
              lineHeight: 1.2,
              margin: 0,
              color: '#111111',
            }}>
              {heading}
            </h2>
          ) : <span />}
          description={subtext ? (
            <p style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 16,
              lineHeight: 1.7,
              color: '#5c5c5c',
              margin: 0,
            }}>
              {subtext}
            </p>
          ) : undefined}
        />
        {items && items.length > 0 && (
          <div className="rsp-grid-2" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 24,
          }}>
            {items.map((item, i) => {
              const card = (
                <div className="hh-card-hover" style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid #E4E4E4',
                  background: '#fff',
                }}>
                  <div style={{
                    aspectRatio: '16 / 10',
                    background: '#FFFFFF',
                    borderBottom: '1px solid #EEEEEC',
                    position: 'relative' as const,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '56px 40px 28px',
                  }}>
                    {item.image?.asset && (
                      <Image
                        src={urlFor(item.image).url()}
                        alt={item.title || ''}
                        fill
                        sizes="(max-width: 767px) 100vw, 50vw"
                        quality={90}
                        style={{ objectFit: 'contain', padding: '56px 40px 28px' }}
                      />
                    )}
                    {item.tag && (
                      <span style={{
                        position: 'absolute' as const,
                        top: 16,
                        left: 16,
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: 11,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase' as const,
                        color: '#1A6AFF',
                        background: '#EAF1FF',
                        border: '1px solid #C9D8FB',
                        borderRadius: 100,
                        padding: '8px 13px',
                      }}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div style={{ padding: '24px 22px 28px', display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
                    {item.title && (
                      <h3 style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: 18,
                        lineHeight: 1.3,
                        margin: 0,
                        color: '#111111',
                      }}>
                        {item.title}
                      </h3>
                    )}
                    {item.description && (
                      <p style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: 14.5,
                        lineHeight: 1.65,
                        color: '#5c5c5c',
                        margin: 0,
                      }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              )
              return item.link ? (
                <Link key={item._key || i} href={item.link} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                  {card}
                </Link>
              ) : (
                <div key={item._key || i}>{card}</div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
