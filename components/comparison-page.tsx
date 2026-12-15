import Image from 'next/image'
import { urlFor } from '@/lib/sanity/client'
import s from './comparison-page.module.css'

interface TableRow {
  _key: string
  feature: string
  toolAText: string
  toolBText: string
  groupLabel?: string
}

interface ComparisonData {
  _id: string
  slug: string
  category: string
  toolAName: string
  toolALogo?: { asset: { _ref: string; url?: string } }
  toolAOverview: string[]
  toolATag: string
  toolBName: string
  toolBLogo?: { asset: { _ref: string; url?: string } }
  toolBOverview: string[]
  toolBTag: string
  bannerImage?: { asset: { _ref: string; url?: string } }
  bannerAlt?: string
  tableIntroHeading?: string
  tableIntroText: string
  tableRows: TableRow[]
  pricingNote?: string
  conclusionHeading?: string
  conclusionOpenText: string
  conclusionToolAText: string
  conclusionToolATake: string
  conclusionToolBText: string
  conclusionToolBTake: string
  conclusionCloseText: string
  imageAlts?: string[]
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/)
  return words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : words[0].slice(0, 1).toUpperCase()
}

export function ComparisonPage({ data }: { data: ComparisonData }) {
  const { toolAName, toolBName, category } = data
  const initA = getInitials(toolAName)
  const initB = getInitials(toolBName)

  const tableHeading = data.tableIntroHeading || `${toolAName} vs ${toolBName}: A Detailed Comparison of Features and Capabilities`
  const conclusionHeading = data.conclusionHeading || `Conclusion: ${toolAName} vs ${toolBName} – Which Is the Right Choice for Your Business?`

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className={s.hero}>
        <div className={s.gridOverlay} />
        <div className={s.heroInner}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1060 }}>
            <div className={s.eyebrow}>
              <span>Tool comparison</span>
              <span className={s.eyebrowDot} />
              <span className={s.eyebrowCategory}>{category}</span>
            </div>
            <h1 className={s.h1}>
              {toolAName} <span className={s.h1Vs}>vs</span> {toolBName}: Which {category} Is Better for Your Business?
            </h1>
          </div>

          {/* Banner */}
          <div className={s.banner}>
            {data.bannerImage?.asset ? (
              <Image
                src={urlFor(data.bannerImage).width(1600).height(900).url()}
                alt={data.bannerAlt || `${toolAName} vs ${toolBName} comparison`}
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            ) : (
              <div className={s.bannerPlaceholder}>
                <div className={s.bannerPlaceholderText}>
                  {toolAName}
                  <span className={s.bannerPlaceholderVs}>vs</span>
                  {toolBName}
                </div>
              </div>
            )}
          </div>

          {/* Tool cards */}
          <div className={s.toolCardsGrid}>
            {/* Tool A */}
            <div className={s.toolCard}>
              <div className={s.toolCardHeader}>
                <div className={`${s.toolBadge} ${s.toolBadgeA}`}>
                  {data.toolALogo?.asset ? (
                    <Image
                      src={urlFor(data.toolALogo).width(80).height(80).url()}
                      alt={`${toolAName} logo`}
                      fill
                      style={{ objectFit: 'contain', background: '#fff', padding: 6 }}
                    />
                  ) : initA}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className={s.toolLabel}>Tool A</div>
                  <div className={s.toolName}>{toolAName}</div>
                </div>
              </div>
              {data.toolAOverview?.map((p, i) => (
                <p key={i} className={s.toolParagraph}>{p}</p>
              ))}
              {data.toolATag && (
                <div className={s.toolTagWrapper}>
                  <div className={s.toolTag}>
                    <span className={s.toolTagLabel}>Best suited for</span>
                    <span style={{ overflowWrap: 'anywhere' }}>{data.toolATag}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Tool B */}
            <div className={s.toolCard}>
              <div className={s.toolCardHeader}>
                <div className={`${s.toolBadge} ${s.toolBadgeB}`}>
                  {data.toolBLogo?.asset ? (
                    <Image
                      src={urlFor(data.toolBLogo).width(80).height(80).url()}
                      alt={`${toolBName} logo`}
                      fill
                      style={{ objectFit: 'contain', background: '#fff', padding: 6 }}
                    />
                  ) : initB}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className={s.toolLabel}>Tool B</div>
                  <div className={s.toolName}>{toolBName}</div>
                </div>
              </div>
              {data.toolBOverview?.map((p, i) => (
                <p key={i} className={s.toolParagraph}>{p}</p>
              ))}
              {data.toolBTag && (
                <div className={s.toolTagWrapper}>
                  <div className={s.toolTag}>
                    <span className={s.toolTagLabel}>Best suited for</span>
                    <span style={{ overflowWrap: 'anywhere' }}>{data.toolBTag}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ────────────────────────────────────── */}
      <section id="comparison" className={s.comparison}>
        <div className={s.comparisonInner}>
          <div className={s.comparisonHeader}>
            <h2 className={s.comparisonH2}>{tableHeading}</h2>
            {data.tableIntroText && (
              <p className={s.comparisonIntro}>{data.tableIntroText}</p>
            )}
          </div>

          {/* Desktop table */}
          <div className={s.desktopTable}>
            <div className={s.tableHead}>
              <div className={s.tableHeadCell}>Activity / Feature</div>
              <div className={s.tableHeadCellBorder}>{toolAName}</div>
              <div className={s.tableHeadCellBorder}>{toolBName}</div>
            </div>
            {data.tableRows?.map((row) => (
              <div key={row._key} className={s.tableRow}>
                <div className={s.tableFeature}>{row.feature}</div>
                <div className={s.tableCell}>{row.toolAText}</div>
                <div className={s.tableCell}>{row.toolBText}</div>
              </div>
            ))}
          </div>

          {/* Mobile cards */}
          <div className={s.mobileCards}>
            {data.tableRows?.map((row) => (
              <div key={row._key} className={s.mobileCard}>
                <div className={s.mobileCardFeature}>{row.feature}</div>
                <div className={s.mobileCardTool}>
                  <div className={s.mobileCardToolLabel}>{toolAName}</div>
                  <p className={s.mobileCardToolText}>{row.toolAText}</p>
                </div>
                <div className={s.mobileCardToolBorder}>
                  <div className={s.mobileCardToolLabel}>{toolBName}</div>
                  <p className={s.mobileCardToolText}>{row.toolBText}</p>
                </div>
              </div>
            ))}
          </div>

          {data.pricingNote && (
            <p className={s.pricingNote}>{data.pricingNote}</p>
          )}
        </div>
      </section>

      {/* ── CONCLUSION ──────────────────────────────────────────── */}
      <section className={s.conclusion}>
        <div className={s.conclusionInner}>
          <div className={s.conclusionHead}>
            <h2 className={s.conclusionH2}>{conclusionHeading}</h2>
            {data.conclusionOpenText && (
              <p className={s.conclusionOpen}>{data.conclusionOpenText}</p>
            )}
          </div>

          <div className={s.verdictContainer}>
            <div className={s.verdictGrid}>
              {/* Tool A verdict */}
              <div className={s.verdictCard}>
                <div className={s.verdictCardHeader}>
                  <div className={`${s.verdictBadge} ${s.verdictBadgeA}`}>
                    {data.toolALogo?.asset ? (
                      <Image
                        src={urlFor(data.toolALogo).width(60).height(60).url()}
                        alt={`${toolAName} logo`}
                        fill
                        style={{ objectFit: 'contain', background: '#fff', padding: 4 }}
                      />
                    ) : initA}
                  </div>
                  <div className={s.verdictToolName}>{toolAName}</div>
                </div>
                {data.conclusionToolAText && (
                  <p className={s.verdictText}>{data.conclusionToolAText}</p>
                )}
                {data.conclusionToolATake && (
                  <p className={s.verdictTake}>{data.conclusionToolATake}</p>
                )}
              </div>

              {/* Tool B verdict */}
              <div className={s.verdictCard}>
                <div className={s.verdictCardHeader}>
                  <div className={`${s.verdictBadge} ${s.verdictBadgeB}`}>
                    {data.toolBLogo?.asset ? (
                      <Image
                        src={urlFor(data.toolBLogo).width(60).height(60).url()}
                        alt={`${toolBName} logo`}
                        fill
                        style={{ objectFit: 'contain', background: '#fff', padding: 4 }}
                      />
                    ) : initB}
                  </div>
                  <div className={s.verdictToolName}>{toolBName}</div>
                </div>
                {data.conclusionToolBText && (
                  <p className={s.verdictText}>{data.conclusionToolBText}</p>
                )}
                {data.conclusionToolBTake && (
                  <p className={s.verdictTake}>{data.conclusionToolBTake}</p>
                )}
              </div>
            </div>

            {data.conclusionCloseText && (
              <div className={s.verdictClose}>
                <svg className={s.verdictCheckIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A6AFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <p className={s.verdictCloseText}>{data.conclusionCloseText}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
