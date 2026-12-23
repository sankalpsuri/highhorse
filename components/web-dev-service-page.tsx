import Link from 'next/link'
import { existsSync, readdirSync } from 'fs'
import { join, extname } from 'path'
import { HeroSection } from '@/components/sections/hero-section'
import { TextImageSection } from '@/components/sections/text-image-section'
import { CardGridSection } from '@/components/sections/card-grid-section'
import { CtaSection } from '@/components/sections/cta-section'
import { StatsSection } from '@/components/sections/stats-section'
import { ProcessStepsSection } from '@/components/sections/process-steps-section'
import { TechSliderSection } from '@/components/sections/tech-slider-section'
import { CaseStudyCardsSection } from '@/components/sections/case-study-cards-section'
import { PortfolioShowcaseSection } from '@/components/sections/portfolio-showcase-section'
import { FaqAccordion } from '@/components/faq-accordion'
import { ScrollReveal } from '@/components/scroll-reveal'

interface WebDevServicePageProps {
  data: {
    _id: string
    title: string
    summary?: string
    accentStyle?: string
    pageBuilder?: any[]
    expertCtaLabel?: string
    faqHeading?: string
    faqEyebrow?: string
    faqBackground?: string
    relatedFaqs?: { _id: string; question: string; answer: any; order?: number }[]
  }
}

const TECH_LOGO_EXTS = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp'])

function getTechLogos(): { name: string; src: string }[] {
  const dir = join(process.cwd(), 'public', 'assets', 'tech-logos')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => TECH_LOGO_EXTS.has(extname(f).toLowerCase()))
    .sort()
    .map((f) => ({
      name: f.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
      src: `/assets/tech-logos/${f}`,
    }))
}

const CARD_ICONS: Record<string, string> = {
  c1: 'M8 7l-5 5 5 5 M16 7l5 5-5 5 M13.5 4l-3 16',
  c2: 'M7 2h10v20H7z M11 18h2',
  c3: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01',
  c4: 'M3 4h18v16H3z M3 9h18 M8 13h8 M8 16h5',
  c5: 'M12 20a8 8 0 1 1 8-8 M12 12l4-4 M4 12h1.5 M12 4v1.5',
  c6: 'M14.5 6.5a4 4 0 0 0 5 5l-8.5 8.5a2.1 2.1 0 0 1-3-3L16.5 8.5a4 4 0 0 0-2-2z',
  c7: 'M4 18l5-5 4 4 7-8 M15 9h5v5',
  n1: 'M5 19c1-3 2.5-4.5 5-5.5 M14 4c3 0 6 3 6 6l-6 6-6-6c0-3 3-6 6-6z M14 9a1 1 0 1 0 0 .01',
  n2: 'M3 9l1.5-5h15L21 9 M4 9v11h16V9 M3 9h18 M9 20v-6h6v6',
  n3: 'M20 7a8 8 0 0 0-14.5 1 M4 17a8 8 0 0 0 14.5-1 M20 3v4h-4 M4 21v-4h4',
  n4: 'M4 21V5l8-2v18 M12 8h8v13 M7 8h2 M7 12h2 M7 16h2 M15 12h2 M15 16h2 M3 21h18',
  i1: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7',
  i2: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 9v5 M9.5 11.5h5',
  i3: 'M3 11l9-7 9 7 M5 9.5V20h14V9.5 M10 20v-5h4v5',
  i4: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5',
  i5: 'M7 17a4 4 0 0 1-.6-8A6 6 0 0 1 18 8a4.5 4.5 0 0 1-1 9z',
  i6: 'M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a1.5 1.5 0 1 0 0-.01 M17 19a1.5 1.5 0 1 0 0-.01',
  i7: 'M3 10l9-6 9 6 M5 10v8 M9.5 10v8 M14.5 10v8 M19 10v8 M3 20h18',
}


function addIconFallbacks(cards?: any[]) {
  if (!cards) return cards
  return cards.map((c) => ({
    ...c,
    svgPath: c.svgPath || CARD_ICONS[c._key] || undefined,
  }))
}

export function WebDevServicePage({ data }: WebDevServicePageProps) {
  const blocks = data.pageBuilder || []
  const byKey: Record<string, any> = {}
  for (const b of blocks) {
    if (b._key) byKey[b._key] = b
  }

  const hero = byKey['hero01']
  const textImage = byKey['text01']
  const challenges = byKey['challenges01']
  const cards01 = byKey['cards01']
  const tech = byKey['tech01']
  const cta = byKey['cta01']
  const stats = byKey['stats01']
  const cards02 = byKey['cards02']
  const processBlock = byKey['process01']
  const checklist = byKey['checklist01']
  const cards03 = byKey['cards03']
  const showcase = byKey['showcase01'] || blocks.find((b: any) => b._type === 'portfolioShowcaseSection')
  const caseStudyBlock = blocks.find((b: any) => b._type === 'caseStudyCardsSection')

  const problemCards = challenges?.challenges?.map((c: string, i: number) => ({
    _key: `ch${i}`,
    title: c,
  }))

  const whyChooseCards = checklist?.items?.map((item: string, i: number) => ({
    _key: `wc${i}`,
    title: item,
  }))

  return (
    <article>
      {hero && (
        <HeroSection
          {...hero}
          heroBackground="white"
          eyebrowText={hero.eyebrowText || 'Website Development Services'}
          headlineHighlights={hero.headlineHighlights || ['Lead-Generating Machine']}
        />
      )}

      {textImage && (
        <ScrollReveal>
          <TextImageSection
            {...textImage}
            eyebrow={textImage.eyebrow || 'Who we are'}
          />
        </ScrollReveal>
      )}

      {challenges && problemCards && (
        <ScrollReveal>
          <CardGridSection
            eyebrow={challenges.eyebrow || 'The problem'}
            heading={challenges.heading}
            subtext={challenges.subtext}
            style="problem-grid"
            ctaText={challenges.ctaText === 'Talk to SEO Expert' ? 'Talk to Web Development Expert' : challenges.ctaText}
            ctaLink={challenges.ctaLink}
            cards={problemCards}
          />
        </ScrollReveal>
      )}

      {cards01 && (
        <ScrollReveal>
          <CardGridSection
            {...cards01}
            eyebrow={cards01.eyebrow || 'What we deliver'}
            headerLayout="split"
            style="icon-grid"
            cards={addIconFallbacks(cards01.cards)}
          />
        </ScrollReveal>
      )}

      {tech && (
        <ScrollReveal>
          <TechSliderSection
            {...tech}
            eyebrow={tech.eyebrow || 'Technologies'}
            headerLayout="split"
            background="white"
            filesystemLogos={getTechLogos()}
          />
        </ScrollReveal>
      )}

      {cta && (
        <ScrollReveal>
          <CtaSection {...cta} variant="blue" />
        </ScrollReveal>
      )}

      {stats && (
        <ScrollReveal>
          <StatsSection
            {...stats}
            eyebrow={stats.eyebrow || 'Results'}
            background="white"
          />
        </ScrollReveal>
      )}

      {cards02 && (
        <ScrollReveal>
          <CardGridSection
            {...cards02}
            eyebrow={cards02.eyebrow || "Who it's for"}
            headerLayout="split"
            style="icon-grid"
            cards={addIconFallbacks(cards02.cards)}
          />
        </ScrollReveal>
      )}

      {processBlock && (
        <ScrollReveal>
          <ProcessStepsSection
            {...processBlock}
            eyebrow={processBlock.eyebrow || 'How we work'}
            headerLayout="split"
            containerStyle="unified"
            background="white"
          />
        </ScrollReveal>
      )}

      {showcase && (
        <ScrollReveal>
          <PortfolioShowcaseSection {...showcase} />
        </ScrollReveal>
      )}

      {caseStudyBlock && (
        <ScrollReveal>
          <CaseStudyCardsSection
            eyebrow="Case study"
            heading={caseStudyBlock.heading}
            subtext={caseStudyBlock.subtext}
            headerLayout="split"
            variant="featured"
            cards={caseStudyBlock.cards}
          />
        </ScrollReveal>
      )}

      {checklist && whyChooseCards && (
        <ScrollReveal>
          <CardGridSection
            eyebrow="Why choose us"
            heading={checklist.heading}
            subtext={checklist.subtext}
            headerLayout="split"
            style="dark"
            darkCardStyle="numbered"
            cards={whyChooseCards}
          />
        </ScrollReveal>
      )}

      {cards03 && (
        <ScrollReveal>
          <CardGridSection
            {...cards03}
            eyebrow={cards03.eyebrow || 'Industries'}
            headerLayout="split"
            style="icon-grid"
            background="white"
            cards={addIconFallbacks(cards03.cards)}
          />
        </ScrollReveal>
      )}

      {data.relatedFaqs && data.relatedFaqs.length > 0 && (
        <ScrollReveal>
          <section style={{
            background: data.faqBackground === 'white' ? '#FFFFFF' : '#F5F5F4',
            borderTop: data.faqBackground === 'white' ? 'none' : '1px solid #E4E4E4',
          }}>
            <div className="rsp-section" style={{ display: 'flex', gap: 64, flexWrap: 'wrap' as const, alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 320px', minWidth: 280 }}>
                <div style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: '11.5px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase' as const,
                  color: '#1A6AFF',
                }}>
                  {data.faqEyebrow || 'Before you ask'}
                </div>
                <h2 style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(1.8rem, 2.6vw, 2.5rem)',
                  lineHeight: 1.2,
                  margin: '0 0 var(--heading-to-desc)',
                  color: '#111111',
                }}>
                  {data.faqHeading || 'Frequently asked questions'}
                </h2>
                <Link href="/faq" style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  color: '#1A6AFF',
                  textDecoration: 'none',
                }}>
                  All questions &rarr;
                </Link>
              </div>
              <div style={{ flex: '1 1 520px', minWidth: 300 }}>
                <FaqAccordion faqs={data.relatedFaqs} />
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}
    </article>
  )
}
