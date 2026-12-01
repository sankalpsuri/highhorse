import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import { SanityImage } from '@/components/sanity-image'
import { LocationHeroForm } from '@/components/location-hero-form'
import { LocationStepCarousel } from '@/components/location-step-carousel'
import { LocationFaqAccordion } from '@/components/location-faq-accordion'
import { ScrollReveal } from '@/components/scroll-reveal'

const CONTACT = '/contact-search-performance-marketing-agency'

const CASE_CARDS = [
  { img: '/assets/landing-seo/case-hioki-v2.jpg', tag: 'B2B Industrial Electronics', name: 'Hioki', desc: 'Scaled qualified B2B leads for Hioki through targeted Google Ads campaigns.' },
  { img: '/assets/landing-seo/case-fech-v2.jpg', tag: 'Local Services', name: 'FECH Moving & Cleaning', desc: 'Taking FECH to the top search results for moving and cleaning.' },
  { img: '/assets/landing-seo/case-party-v2.jpg', tag: 'E-commerce · Party Supplies', name: 'Party Rack', desc: 'Helped Party Rack start from scratch and go online.' },
  { img: '/assets/landing-seo/case-justpure-v2.jpg', tag: 'E-commerce · B2C', name: 'Just Pure', desc: 'Built a Shopify website to power B2C ecommerce growth for Just Pure.' },
  { img: '/assets/landing-seo/case-speedex-v2.jpg', tag: 'Consumer Electronics', name: 'Speedex', desc: 'Website and marketplace optimisation driving top search rankings.' },
  { img: '/assets/landing-seo/case-setmi-v2.jpg', tag: 'B2B Industrial Electronics', name: 'Setmi India', desc: "Powering Setmi India's sales journey." },
  { img: '/assets/landing-seo/case-easyaccess-v2.jpg', tag: 'Business Consultancy', name: 'Easy Access Management Consultancies', desc: 'Consistent lead generation for business setup in Dubai, UAE.' },
  { img: '/assets/landing-seo/case-bawa-v2.jpg', tag: 'Industrial Manufacturing', name: 'Bawa Polymers', desc: "Boosting Bawa's online presence in the insulating varnish industry." },
  { img: '/assets/landing-seo/case-5min-v2.jpg', tag: 'E-commerce · Ready Meals', name: '5 Minutes to Delhi', desc: 'Seamless digital transformation across web and marketplace.' },
  { img: '/assets/landing-seo/case-antharaaah-v2.jpg', tag: 'Hospitality', name: 'Antharaaah Nature Stay', desc: 'SEO-optimised websites to seamless booking funnels that drive conversions.' },
  { img: '/assets/landing-seo/case-gurukul-v2.jpg', tag: 'Education · Play School', name: 'Gurukul', desc: "Building Gurukul's digital presence with SEO and clear brand storytelling." },
]

const TESTIMONIALS: { img: string; pos: string; name: string; company: string; quote: string }[] = []

// populated below to avoid smart-quote encoding issues
TESTIMONIALS.push(
  { img: "/assets/landing-seo/client-vishwanath.png", pos: "50% 40%", name: "Vishwanath Kapoor", company: "Setmi India", quote: "High Horse helped us scale our Google and Meta campaigns efficiently. The team is data-driven and always keeps us informed about what’s working." },
  { img: "/assets/landing-seo/client-prabhnoor.jpg", pos: "52% 20%", name: "Prabhnoor Bawa", company: "BAWA Polymers", quote: "We loved how the team handled everything from creatives to reports. It’s easy to see the progress without getting lost in technical details." },
  { img: "/assets/landing-seo/client-sai.jpg", pos: "47% 18%", name: "Sai Sud", company: "Sud & Sud", quote: "Honestly, I wasn’t sure about hiring another agency, but these guys got our ads working. I can see the numbers going up, and they explain in plain language." },
  { img: "/assets/landing-seo/client-francis.jpg", pos: "45% 35%", name: "Francis Krajewski", company: "5 Minutes to Delhi", quote: "They pointed out where leads were dropping off on our site. Made a few changes and conversions improved. Simple but effective." },
)

const SERVICE_ICONS: Record<string, string> = {
  'Technical SEO': 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1',
  'On-Page SEO': 'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4',
  'Off-Page SEO': 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  'Local SEO': 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'Ecommerce SEO': 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01',
  'Content SEO': 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4',
  'AI Search Optimization': 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z',
}

interface ServiceLocationData {
  _id: string
  service: string
  location: string
  slug: string
  heroEyebrow?: string
  heroHeadline?: string
  heroHighlight?: string
  heroParagraphs?: string[]
  heroPoints?: string[]
  heroCtaText?: string
  heroPhoneCtaText?: string
  heroPhoneNumber?: string
  formButtonText?: string
  whyEyebrow?: string
  whyHeading?: string
  whyParagraphs?: string[]
  whyImage?: any
  processEyebrow?: string
  processHeading?: string
  processSubtext?: string
  processSteps?: { _key?: string; title: string; body: string }[]
  choiceEyebrow?: string
  choiceHeading?: string
  choiceSubtext?: string
  differentiators?: string[]
  projectShowcases?: { _key?: string; title?: string; image?: any; alt?: string; campaignType?: string; metricLabel?: string; metricValue?: string }[]
  servicesHeading?: string
  servicesSubtext?: string
  serviceCards?: { _key?: string; title: string; description: string; svgPath?: string; featured?: boolean }[]
  servicesAdditionalBlocks?: { _key?: string; heading?: string; body?: string; bullets?: string[]; isSubheading?: boolean }[]
  servicesAdditionalCta?: string
  industriesEyebrow?: string
  industriesHeading?: string
  industriesParagraphs?: string[]
  industries?: string[]
  faqHeading?: string
  faqs?: { _key?: string; question: string; answer: string }[]
  seo?: any
  serviceDefaults?: {
    whyImage?: any
    showcaseImage1?: any
    showcaseImage2?: any
  }
}

function ServiceIcon({ path }: { path: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A6AFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

export function ServiceLocationPage({ data }: { data: ServiceLocationData }) {
  const { service, location, slug } = data
  const serviceIn = `${service} in ${location}`
  const defaults = data.serviceDefaults
  const defaultShowcaseImages = [defaults?.showcaseImage1, defaults?.showcaseImage2].filter((img) => img?.asset)

  const effectiveShowcases = (() => {
    const raw = data.projectShowcases && data.projectShowcases.length > 0
      ? data.projectShowcases
      : defaultShowcaseImages.map((img, i) => ({ _key: `default${i}`, image: img, alt: undefined as string | undefined }))
    return raw.map((p, i) => ({
      ...p,
      image: p.image?.asset ? p.image : defaultShowcaseImages[i] || null,
    }))
  })()

  return (
    <article style={{ fontFamily: "'Poppins', sans-serif", color: '#0A0A0C', background: '#FFFFFF', overflowX: 'clip' as any }}>
      <style>{`@keyframes hhrise { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }`}</style>

      {/* ── 1. HERO ────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', background: '#0A0A0C', color: '#F5F5F4' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(110% 90% at 30% 20%,#000 20%,transparent 80%)', WebkitMaskImage: 'radial-gradient(110% 90% at 30% 20%,#000 20%,transparent 80%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: -220, right: -160, width: 760, height: 760, borderRadius: '50%', background: 'radial-gradient(circle,rgba(26,106,255,0.34),rgba(26,106,255,0) 66%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -260, left: -200, width: 620, height: 620, borderRadius: '50%', background: 'radial-gradient(circle,rgba(26,106,255,0.2),rgba(26,106,255,0) 66%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', position: 'relative', display: 'flex', gap: 'clamp(36px, 5vw, 72px)', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1.25 1 520px', minWidth: 0, animation: 'hhrise .6s ease both' }}>
            <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7FA8FF', marginBottom: 16 }}>
              {data.heroEyebrow || serviceIn}
            </div>
            <h1 style={{ font: "800 clamp(2rem, 4vw, 3.4rem)/1.1 'Montserrat', sans-serif", margin: '0 0 22px', letterSpacing: '-0.02em', color: '#fff', textWrap: 'balance' as any }}>
              {data.heroHeadline
                ? data.heroHighlight
                  ? <>
                      {data.heroHeadline.split(data.heroHighlight)[0]}
                      <span style={{ color: '#5B95FF' }}>{data.heroHighlight}</span>
                      {data.heroHeadline.split(data.heroHighlight).slice(1).join(data.heroHighlight)}
                    </>
                  : data.heroHeadline
                : <>Grow Your Business with <span style={{ color: '#5B95FF' }}>Result-Driven</span> {serviceIn}</>
              }
            </h1>
            {data.heroParagraphs?.map((p, i) => (
              <p key={i} style={{ font: "400 clamp(15px, 1.2vw, 16.5px)/1.7 'Poppins', sans-serif", color: '#C9C9CD', maxWidth: 620, margin: i === (data.heroParagraphs!.length - 1) ? '0 0 26px' : '0 0 14px', textWrap: 'pretty' as any }}>
                {p}
              </p>
            ))}
            {data.heroPoints && data.heroPoints.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                {data.heroPoints.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#1A6AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    </div>
                    <span style={{ font: "500 15px/1.5 'Poppins', sans-serif", color: '#F5F5F4' }}>{pt}</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href={CONTACT} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 14.5px 'Montserrat', sans-serif", background: '#fff', color: '#0A0A0C', padding: '16px 26px', borderRadius: 100, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, background .18s, color .18s' }}>
                {data.heroCtaText || 'Get a Free SEO Audit'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
              </Link>
              <a href={`tel:${data.heroPhoneNumber || '+918287194831'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 14.5px 'Montserrat', sans-serif", background: 'transparent', color: '#fff', border: '1px solid #3A3A3F', padding: '15px 26px', borderRadius: 100, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, border-color .18s' }}>
                {data.heroPhoneCtaText || 'Talk to Our SEO Experts'}
              </a>
            </div>
          </div>
          <div style={{ flex: '1 1 400px', minWidth: 0, maxWidth: 520 }}>
            <LocationHeroForm
              buttonText={data.formButtonText || 'Book a Strategy Call'}
              source={slug}
            />
          </div>
        </div>
      </section>

      {/* ── 2. CASE STUDIES (fixed — same on every page) ───── */}
      <ScrollReveal>
        <section style={{ background: '#FFFFFF' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 96px) clamp(20px, 4vw, 32px)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px 40px', flexWrap: 'wrap', marginBottom: 'clamp(28px, 4vw, 48px)' }}>
              <div style={{ flex: '1 1 520px', minWidth: 0 }}>
                <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.1em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>Evidence Over Claims</div>
                <h2 style={{ font: "700 clamp(1.7rem, 2.8vw, 2.6rem)/1.16 'Montserrat', sans-serif", margin: 0, color: '#0A0A0C', textWrap: 'pretty' as any, maxWidth: 760 }}>Search and digital growth work across industries.</h2>
              </div>
              <Link href={CONTACT} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: "600 14px 'Montserrat', sans-serif", color: '#1A6AFF', background: '#fff', border: '1px solid #1A6AFF', padding: '15px 22px', borderRadius: 6, whiteSpace: 'nowrap', flexShrink: 0, textDecoration: 'none', transition: 'background .18s, color .18s, transform .18s' }}>Get a Quote</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
              {CASE_CARDS.map((c) => (
                <div key={c.name} style={{ display: 'flex', flexDirection: 'column', background: '#fff', border: '1px solid #E4E4E4', borderRadius: 14, overflow: 'hidden', transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                  <div style={{ aspectRatio: '4/3', background: '#F4F4F2', overflow: 'hidden', borderBottom: '1px solid #EEEEEC', position: 'relative' }}>
                    <Image src={c.img} alt={c.name} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div style={{ padding: '22px 22px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ font: "600 12px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF' }}>{c.tag}</div>
                    <div style={{ font: "700 18px/1.3 'Montserrat', sans-serif", color: '#0A0A0C' }}>{c.name}</div>
                    <p style={{ font: "400 15px/1.55 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── 3. WHY HIGH HORSE ─────────────────────────────── */}
      <ScrollReveal>
        <section style={{ background: '#F5F5F4', borderTop: '1px solid #EAEAE8' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)' }}>
            <div style={{ textAlign: 'center', margin: '0 auto clamp(28px, 4vw, 52px)', maxWidth: 860 }}>
              <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>
                {data.whyEyebrow || 'Why High Horse'}
              </div>
              <h2 style={{ font: "700 clamp(1.75rem, 3vw, 2.75rem)/1.18 'Montserrat', sans-serif", margin: 0, letterSpacing: '-0.01em', color: '#0A0A0C', textWrap: 'balance' as any }}>
                {data.whyHeading || <>Why is High Horse the Right <span style={{ color: '#1A6AFF' }}>SEO Agency in {location}</span> for Your Business Growth?</>}
              </h2>
            </div>
            <div style={{ display: 'flex', gap: 'clamp(28px, 5vw, 64px)', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: '1 1 440px', minWidth: 0, position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '18px -18px -18px 18px', borderRadius: 24, border: '1px solid #C9D8FB', background: '#EEF4FF', pointerEvents: 'none' }} />
                <div style={{ position: 'relative', borderRadius: 22, border: '1px solid #E4E4E4', background: '#fff', boxShadow: '0 30px 60px rgba(10,10,12,0.12)' }}>
                  {(() => {
                    const whyImg = data.whyImage?.asset ? data.whyImage : data.serviceDefaults?.whyImage?.asset ? data.serviceDefaults.whyImage : null
                    return whyImg ? (
                      <SanityImage
                        src={urlFor(whyImg).width(900).url()}
                        alt={`${service} results and strategy for businesses in ${location} – High Horse`}
                        width={900}
                        height={675}
                        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 22 }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        quality={90}
                      />
                    ) : (
                      <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg, #EEF4FF, #C9D8FB)', borderRadius: 22 }} />
                    )
                  })()}
                </div>
              </div>
              <div style={{ flex: '1 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
                {data.whyParagraphs?.map((p, i) => (
                  <p key={i} style={{ font: "400 clamp(15px, 1.2vw, 16.5px)/1.75 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{p}</p>
                ))}
                <Link href={CONTACT} style={{ alignSelf: 'flex-start', marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 14px 'Montserrat', sans-serif", background: '#0A0A0C', color: '#fff', padding: '16px 28px', borderRadius: 8, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, background .18s, box-shadow .18s' }}>Get a Quote</Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── 4. SEO PROCESS (step carousel) ────────────────── */}
      {data.processSteps && data.processSteps.length > 0 && (
        <ScrollReveal>
          <section id="how-we-work" style={{ background: '#FFFFFF' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', display: 'flex', gap: 'clamp(28px, 5vw, 64px)', flexWrap: 'wrap', alignItems: 'stretch' }}>
              <div style={{ flex: '1 1 460px', minWidth: 0, position: 'relative', overflow: 'hidden', borderRadius: 24, background: 'linear-gradient(140deg, #F5F5F4 0%, #E4E4E2 100%)', border: '1px solid #E4E4E4', padding: 'clamp(28px, 4vw, 56px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 'clamp(280px, 32vw, 420px)' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(10,10,12,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,12,0.05) 1px,transparent 1px)', backgroundSize: '44px 44px', maskImage: 'radial-gradient(90% 90% at 100% 0%,#000 10%,transparent 70%)', WebkitMaskImage: 'radial-gradient(90% 90% at 100% 0%,#000 10%,transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ position: 'relative' }}>
                  <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>
                    {data.processEyebrow || 'Our SEO Process'}
                  </div>
                  <h2 style={{ font: "700 clamp(1.75rem, 3vw, 2.6rem)/1.16 'Montserrat', sans-serif", margin: '0 0 18px', letterSpacing: '-0.01em', color: '#0A0A0C', textWrap: 'pretty' as any }}>
                    {data.processHeading || 'Our Proven SEO Process for Sustainable Online Growth'}
                  </h2>
                  <p style={{ font: "400 clamp(15px, 1.2vw, 16px)/1.7 'Poppins', sans-serif", color: '#55555A', margin: 0, maxWidth: 520, textWrap: 'pretty' as any }}>
                    {data.processSubtext || 'Successful SEO requires a structured approach, consistent optimization, and continuous performance monitoring. Our process focuses on identifying opportunities and improving your website\'s search performance.'}
                  </p>
                </div>
              </div>
              <LocationStepCarousel steps={data.processSteps} />
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ── 5. RIGHT CHOICE / DIFFERENTIATORS ────────────── */}
      <ScrollReveal>
        <section style={{ background: '#F5F5F4', borderTop: '1px solid #EAEAE8', borderBottom: '1px solid #EAEAE8' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', display: 'flex', flexDirection: 'column', gap: 'clamp(40px, 6vw, 88px)' }}>
            {/* Top row: intro + differentiators card */}
            <div style={{ display: 'flex', gap: 'clamp(28px, 5vw, 64px)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 420px', minWidth: 0 }}>
                <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>
                  {data.choiceEyebrow || 'What Makes High Horse the Right Choice?'}
                </div>
                <h2 style={{ font: "700 clamp(1.75rem, 3vw, 2.75rem)/1.14 'Montserrat', sans-serif", margin: '0 0 20px', letterSpacing: '-0.01em', color: '#0A0A0C', textWrap: 'pretty' as any }}>
                  {data.choiceHeading || <>More Than Rankings – We Focus on <span style={{ color: '#1A6AFF' }}>Real Business Growth</span></>}
                </h2>
                <p style={{ font: "400 clamp(15px, 1.2vw, 16.5px)/1.75 'Poppins', sans-serif", color: '#55555A', margin: 0, maxWidth: 540, textWrap: 'pretty' as any }}>
                  {data.choiceSubtext || 'At High Horse, we believe SEO should contribute to meaningful business outcomes, not just higher keyword positions. We combine strategic planning, creative execution, and technical expertise to help businesses build a stronger digital presence.'}
                </p>
              </div>
              {data.differentiators && data.differentiators.length > 0 && (
                <div style={{ flex: '1.1 1 480px', minWidth: 0, background: '#fff', border: '1px solid #E4E4E4', borderRadius: 22, padding: 'clamp(22px, 3vw, 36px)', boxShadow: '0 20px 44px rgba(10,10,12,0.06)' }}>
                  <div style={{ font: "700 16px 'Montserrat', sans-serif", color: '#0A0A0C', marginBottom: 18 }}>Our Key Differentiators</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: '0 28px' }}>
                    {data.differentiators.map((d, i) => (
                      <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 0', borderTop: '1px solid #EEEEEC' }}>
                        <div style={{ font: "800 13px 'Montserrat', sans-serif", color: '#1A6AFF', minWidth: 22, paddingTop: 2 }}>{String(i + 1).padStart(2, '0')}</div>
                        <div style={{ font: "500 15px/1.5 'Poppins', sans-serif", color: '#0A0A0C', textWrap: 'pretty' as any }}>{d}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom row: project showcases */}
            {effectiveShowcases.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 3vw, 36px)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px 40px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1 1 480px', minWidth: 0 }}>
                    <h3 style={{ font: "700 clamp(1.4rem, 2.2vw, 1.9rem)/1.2 'Montserrat', sans-serif", margin: '0 0 10px', color: '#0A0A0C' }}>Explore Our Work</h3>
                    <p style={{ font: "400 15.5px/1.65 'Poppins', sans-serif", color: '#55555A', margin: 0, maxWidth: 560, textWrap: 'pretty' as any }}>See how our team approaches digital growth, website optimization, and online marketing through selected projects.</p>
                  </div>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <Link href="/case-studies" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 14px 'Montserrat', sans-serif", background: '#0A0A0C', color: '#fff', padding: '15px 26px', borderRadius: 8, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, background .18s' }}>
                      Explore Our Work
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
                    </Link>
                    <Link href={CONTACT} style={{ display: 'inline-flex', alignItems: 'center', font: "600 14px 'Montserrat', sans-serif", background: '#fff', color: '#0A0A0C', border: '1px solid #D4D4D2', padding: '14px 24px', borderRadius: 8, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, border-color .18s' }}>
                      Discuss Your Project
                    </Link>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}>
                  {effectiveShowcases.map((p, i) => (
                    <div key={p._key || i} style={{ display: 'flex', flexDirection: 'column', gap: 18, background: '#fff', border: '1px solid #E4E4E4', borderRadius: 18, padding: 'clamp(18px, 2vw, 24px)', boxShadow: '0 8px 24px rgba(10,10,12,0.05)', transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                      <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid #EEEEEC', background: '#fff' }}>
                        {p.image?.asset ? (
                          <SanityImage src={urlFor(p.image).width(800).url()} alt={p.alt || `${service} project results in ${location} – High Horse`} width={2036} height={783} style={{ width: '100%', height: 'auto', display: 'block' }} sizes="(max-width: 768px) 100vw, 50vw" />
                        ) : (
                          <div style={{ aspectRatio: '2036/783', background: '#F4F4F2' }} />
                        )}
                      </div>
                      <Link href={CONTACT} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', font: "600 14px 'Montserrat', sans-serif", background: '#0A0A0C', color: '#fff', padding: '14px 20px', borderRadius: 100, textDecoration: 'none', transition: 'background .18s, transform .18s' }}>Book a Call</Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      {/* ── 6. OUR SEO SERVICES ───────────────────────────── */}
      {data.serviceCards && data.serviceCards.length > 0 && (
        <ScrollReveal>
          <section style={{ background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px 48px', flexWrap: 'wrap', marginBottom: 'clamp(28px, 4vw, 52px)' }}>
                <div style={{ flex: '1 1 520px', minWidth: 0 }}>
                  <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>Our {serviceIn}</div>
                  <h2 style={{ font: "700 clamp(1.75rem, 3vw, 2.75rem)/1.14 'Montserrat', sans-serif", margin: 0, letterSpacing: '-0.01em', color: '#0A0A0C', maxWidth: 720, textWrap: 'pretty' as any }}>
                    {data.servicesHeading || 'Comprehensive SEO Solutions to Strengthen Your Online Presence'}
                  </h2>
                </div>
                <p style={{ flex: '0 1 440px', minWidth: 0, font: "400 15.5px/1.65 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>
                  {data.servicesSubtext || 'Every business has different search requirements. Our SEO solutions cover multiple aspects of website optimization to improve search visibility, attract relevant visitors, and support sustainable growth.'}
                </p>
              </div>

              {/* Service cards: featured card is large, rest are smaller */}
              {(() => {
                const featured = data.serviceCards!.find((c) => c.featured)
                const regular = data.serviceCards!.filter((c) => !c.featured)
                const topRow = regular.slice(0, 3)
                const bottomRow = regular.slice(3)

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {/* Row 1: featured large + first 2-3 regular */}
                    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'stretch' }}>
                      {featured && (
                        <div style={{ flex: '1 1 460px', minWidth: 0, minHeight: 'clamp(260px, 30vw, 400px)', position: 'relative', overflow: 'hidden', background: '#fff', border: '1px solid #E4E4E4', borderRadius: 24, padding: 'clamp(26px, 3vw, 40px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28, transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                          <div style={{ position: 'absolute', right: -90, top: -90, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,106,255,0.14), rgba(26,106,255,0) 68%)', pointerEvents: 'none' }} />
                          <div style={{ position: 'absolute', right: 'clamp(16px, 3vw, 36px)', bottom: -18, font: "800 clamp(110px, 14vw, 190px)/1 'Montserrat', sans-serif", color: 'transparent', WebkitTextStroke: '1.5px #E4E4E4', pointerEvents: 'none' }}>01</div>
                          <div style={{ width: 56, height: 56, borderRadius: 12, background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <ServiceIcon path={featured.svgPath || SERVICE_ICONS[featured.title] || SERVICE_ICONS['Technical SEO']} />
                          </div>
                          <div style={{ position: 'relative', maxWidth: 440 }}>
                            <h3 style={{ font: "700 clamp(22px, 2.2vw, 28px)/1.2 'Montserrat', sans-serif", margin: '0 0 12px', color: '#0A0A0C' }}>{featured.title}</h3>
                            <p style={{ font: "400 15.5px/1.6 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{featured.description}</p>
                          </div>
                        </div>
                      )}
                      <div style={{ flex: '1 1 460px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', flex: '1 1 auto' }}>
                          {topRow.slice(0, 2).map((card, i) => (
                            <div key={card._key || i} style={{ flex: '1 1 260px', minWidth: 0, background: '#fff', border: '1px solid #E4E4E4', borderRadius: 20, padding: 26, display: 'flex', flexDirection: 'column', gap: 14, transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                              <div style={{ width: 46, height: 46, borderRadius: 12, background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <ServiceIcon path={card.svgPath || SERVICE_ICONS[card.title] || ''} />
                              </div>
                              <h3 style={{ font: "700 17px/1.3 'Montserrat', sans-serif", margin: 0, color: '#0A0A0C' }}>{card.title}</h3>
                              <p style={{ font: "400 14.5px/1.6 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{card.description}</p>
                            </div>
                          ))}
                        </div>
                        {topRow[2] && (
                          <div style={{ flex: '1 1 auto', background: '#fff', border: '1px solid #E4E4E4', borderRadius: 20, padding: 26, display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap', transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                            <div style={{ width: 46, height: 46, borderRadius: 12, background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <ServiceIcon path={topRow[2].svgPath || SERVICE_ICONS[topRow[2].title] || ''} />
                            </div>
                            <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                              <h3 style={{ font: "700 17px/1.3 'Montserrat', sans-serif", margin: '0 0 8px', color: '#0A0A0C' }}>{topRow[2].title}</h3>
                              <p style={{ font: "400 14.5px/1.6 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{topRow[2].description}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Row 2: remaining cards + CTA card */}
                    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'stretch' }}>
                      {bottomRow.map((card, i) => (
                        <div key={card._key || i} style={{ flex: '1 1 240px', minWidth: 0, background: '#fff', border: '1px solid #E4E4E4', borderRadius: 20, padding: 26, display: 'flex', flexDirection: 'column', gap: 14, transition: 'transform .22s, box-shadow .22s, border-color .22s' }}>
                          <div style={{ width: 46, height: 46, borderRadius: 12, background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <ServiceIcon path={card.svgPath || SERVICE_ICONS[card.title] || ''} />
                          </div>
                          <h3 style={{ font: "700 17px/1.3 'Montserrat', sans-serif", margin: 0, color: '#0A0A0C' }}>{card.title}</h3>
                          <p style={{ font: "400 14.5px/1.6 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{card.description}</p>
                        </div>
                      ))}
                      <Link href={CONTACT} style={{ flex: '1 1 240px', minWidth: 0, position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #2A78FF 0%, #1A6AFF 50%, #1458D6 100%)', borderRadius: 20, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 28, color: '#fff', boxShadow: '0 18px 40px rgba(26,106,255,0.28)', textDecoration: 'none', transition: 'transform .22s, box-shadow .22s' }}>
                        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)', backgroundSize: '28px 28px', maskImage: 'linear-gradient(160deg, transparent 30%, #000)', WebkitMaskImage: 'linear-gradient(160deg, transparent 30%, #000)', pointerEvents: 'none' }} />
                        <div style={{ position: 'relative', font: "700 clamp(19px, 1.7vw, 22px)/1.3 'Montserrat', sans-serif", color: '#fff', textWrap: 'balance' as any }}>Find the Right SEO Solution for Your Business</div>
                        <div style={{ position: 'relative', width: 46, height: 46, borderRadius: '50%', background: '#fff', color: '#1A6AFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
                        </div>
                      </Link>
                    </div>
                  </div>
                )
              })()}
              {data.servicesAdditionalBlocks && data.servicesAdditionalBlocks.length > 0 && (
                <div style={{ marginTop: 'clamp(48px, 6vw, 80px)', display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 3vw, 36px)' }}>
                  {data.servicesAdditionalBlocks.map((block, i) => (
                    <div key={block._key || i}>
                      {block.heading && (
                        block.isSubheading
                          ? <h4 style={{ font: "700 clamp(17px, 1.5vw, 20px)/1.3 'Montserrat', sans-serif", margin: '0 0 10px', color: '#0A0A0C' }}>{block.heading}</h4>
                          : <h3 style={{ font: "700 clamp(1.3rem, 2.2vw, 1.8rem)/1.2 'Montserrat', sans-serif", margin: '0 0 14px', letterSpacing: '-0.01em', color: '#0A0A0C', textWrap: 'pretty' as any }}>{block.heading}</h3>
                      )}
                      {block.body && (
                        <p style={{ font: "400 clamp(15px, 1.2vw, 16.5px)/1.75 'Poppins', sans-serif", color: '#55555A', margin: 0, maxWidth: 760, textWrap: 'pretty' as any }}>{block.body}</p>
                      )}
                      {block.bullets && block.bullets.length > 0 && (
                        <ul style={{ margin: '12px 0 0', paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {block.bullets.map((b, j) => (
                            <li key={j} style={{ font: "400 clamp(15px, 1.2vw, 16px)/1.65 'Poppins', sans-serif", color: '#55555A' }}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  {data.servicesAdditionalCta && (
                    <Link href={CONTACT} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 14.5px 'Montserrat', sans-serif", background: '#0A0A0C', color: '#fff', padding: '16px 28px', borderRadius: 8, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'transform .18s, background .18s, box-shadow .18s' }}>
                      {data.servicesAdditionalCta}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ── 7. INDUSTRIES ─────────────────────────────────── */}
      {data.industries && data.industries.length > 0 && (
        <ScrollReveal>
          <section style={{ background: '#F5F5F4', borderTop: '1px solid #EAEAE8' }}>
            <div style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(28px, 4vw, 48px)' }}>
              <div style={{ textAlign: 'center', maxWidth: 880, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>
                  {data.industriesEyebrow || 'Industries we serve'}
                </div>
                <h2 style={{ font: "800 clamp(1.75rem, 3vw, 2.75rem)/1.14 'Montserrat', sans-serif", margin: '0 0 22px', letterSpacing: '-0.01em', textTransform: 'uppercase', color: '#0A0A0C', textWrap: 'balance' as any }}>
                  {data.industriesHeading || <>Specialized SEO Solutions for <span style={{ color: '#1A6AFF' }}>Every Industry</span></>}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {data.industriesParagraphs?.map((p, i) => (
                    <p key={i} style={{ font: "400 clamp(15px, 1.2vw, 16.5px)/1.75 'Poppins', sans-serif", color: '#55555A', margin: 0, textWrap: 'pretty' as any }}>{p}</p>
                  ))}
                </div>
              </div>
              <div style={{ width: '100%', display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))' }}>
                {data.industries.map((ind, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: 56, padding: '10px 18px', borderRadius: 100, background: '#0A0A0C', color: '#fff', font: "500 14px/1.3 'Poppins', sans-serif", textWrap: 'balance' as any, transition: 'background .2s, transform .2s, box-shadow .2s', cursor: 'default' }}>
                    {ind}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ── 8. TESTIMONIALS (fixed — same on every page) ── */}
      <ScrollReveal>
        <section style={{ background: '#FFFFFF', borderTop: '1px solid #EAEAE8' }}>
          <div style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 3vw, 40px)' }}>
            <h2 style={{ font: "700 clamp(1.75rem, 3vw, 2.75rem)/1.14 'Montserrat', sans-serif", margin: 0, letterSpacing: '-0.01em', color: '#0A0A0C', maxWidth: 620, textWrap: 'pretty' as any }}>We Don&apos;t Make Claims, We Show Real, Proven Results</h2>
            <div style={{ display: 'grid', gap: '28px 32px', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))' }}>
              {TESTIMONIALS.map((t) => (
                <div key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, padding: '28px 18px', border: '1px solid transparent', borderRadius: 18, transition: 'border-color .2s, transform .2s, box-shadow .2s, background .2s' }}>
                  <div style={{ width: 120, height: 120, borderRadius: '50%', overflow: 'hidden', background: '#F4F4F2', border: '3px solid #fff', boxShadow: '0 0 0 1px #E6E6E4, 0 10px 24px rgba(10,10,12,0.1)', flexShrink: 0, position: 'relative' }}>
                    <Image src={t.img} alt={t.name} fill quality={90} style={{ objectFit: 'cover', objectPosition: t.pos }} sizes="240px" />
                  </div>
                  <svg width="30" height="22" viewBox="0 0 30 22" fill="#1A6AFF" style={{ marginTop: 6 }}>
                    <path d="M0 22V13C0 5.8 3.6 1.4 10.8 0l1.6 3.2C8.6 4.4 6.6 6.8 6.2 10H12v12z M17 22V13c0-7.2 3.6-11.6 10.8-13l1.6 3.2C25.6 4.4 23.6 6.8 23.2 10H29v12z" />
                  </svg>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <div style={{ font: "500 16px/1.4 'Poppins', sans-serif", color: '#1A6AFF' }}>{t.name}</div>
                    <div style={{ font: "700 15px/1.4 'Montserrat', sans-serif", color: '#1A6AFF' }}>{t.company}</div>
                  </div>
                  <p style={{ font: "400 14.5px/1.65 'Poppins', sans-serif", color: '#144FC0', margin: '8px 0 0', textWrap: 'pretty' as any }}>{t.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── 9. FAQ ────────────────────────────────────────── */}
      {data.faqs && data.faqs.length > 0 && (
        <ScrollReveal>
          <section style={{ background: '#F5F5F4', color: '#0A0A0C', position: 'relative', overflow: 'hidden', borderTop: '1px solid #EAEAE8' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(10,10,12,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,12,0.045) 1px,transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(70% 80% at 0% 0%,#000 15%,transparent 70%)', WebkitMaskImage: 'radial-gradient(70% 80% at 0% 0%,#000 15%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(30px, calc(18.5vw - 42px), 104px) clamp(20px, 4vw, 32px)', position: 'relative', display: 'flex', gap: 'clamp(32px, 6vw, 80px)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 340px', minWidth: 0 }}>
                <div style={{ font: "600 11.5px 'Montserrat', sans-serif", letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1A6AFF', marginBottom: 16 }}>Before you ask</div>
                <h2 style={{ font: "800 clamp(1.9rem, 3.4vw, 3rem)/1.1 'Montserrat', sans-serif", margin: '0 0 26px', letterSpacing: '-0.015em', color: '#0A0A0C', textWrap: 'balance' as any }}>
                  {data.faqHeading || <>Frequently Asked Questions About <span style={{ color: '#1A6AFF' }}>{serviceIn}</span></>}
                </h2>
                <Link href={CONTACT} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: "600 15px 'Montserrat', sans-serif", color: '#0A0A0C', borderBottom: '1px solid #1A6AFF', paddingBottom: 6, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'gap .18s, color .18s' }}>
                  Ask your question
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
                </Link>
              </div>
              <LocationFaqAccordion faqs={data.faqs} />
            </div>
          </section>
        </ScrollReveal>
      )}
    </article>
  )
}
