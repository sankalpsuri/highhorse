import { createClient } from 'next-sanity'
import { config } from 'dotenv'
config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-08-13',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const PAGE_ID = 'chatgpt-ads-service-page'
const CONTACT = '/contact-search-performance-marketing-agency'

function block(key: string, text: string, marks: string[] = []) {
  return {
    _type: 'block' as const,
    _key: key,
    style: 'normal' as const,
    markDefs: [],
    children: [{ _type: 'span' as const, _key: `${key}s`, marks, text }],
  }
}

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  const existing = await client.fetch(
    `*[_type == "servicePage" && _id == $id][0]{ _id, title, "slug": slug.current }`,
    { id: PAGE_ID },
  )
  if (!existing) {
    console.error('ChatGPT Ads page not found')
    process.exit(1)
  }
  console.log(`Found: ${existing.title} (${existing.slug})`)

  const pageBuilder = [
    // 1. HERO — white banner style, wide image placeholder, no widget
    {
      _type: 'heroSection',
      _key: 'hero1',
      eyebrowText: 'ChatGPT Ads',
      eyebrowDotColor: 'orange',
      heroBackground: 'white',
      headline: 'Reach buyers while they are still deciding, inside ChatGPT',
      headlineHighlights: ['inside ChatGPT'],
      subheadline:
        'Your customers now work through their options in a conversation, not a results page. We build and run paid placements inside that conversation, with the same discipline we apply to search and shopping.',
      ctaText: 'Book a strategy call',
      ctaLink: CONTACT,
      textAlign: 'left',
    },

    // 2. TEXT+IMAGE — "A new placement, not a new set of rules"
    {
      _type: 'textImageSection',
      _key: 'work1',
      eyebrow: 'Work with us on ChatGPT Ads',
      heading: 'A new placement, not a new set of rules',
      bodyText: [
        block('b1', 'Assistant traffic behaves differently from a results page. Intent arrives mid-conversation, sessions are longer, and a single answer can end the search. Most teams either ignore the channel or treat it like display inventory.'),
        block('b2', 'We run it as performance media: measured against pipeline, not impressions.', ['strong']),
      ],
      bullets: [
        'Placements built around buying questions, not broad audiences',
        'Creative written for a conversation, not a banner slot',
        'Spend judged against qualified pipeline, not impressions',
        'Overlap with your paid search and shopping accounts managed deliberately',
        'Reporting that shows what the channel added, not what it touched',
      ],
      bulletStyle: 'divider',
      ctaText: 'Find Your Search Opportunity',
      ctaLink: CONTACT,
      ctaStyle: 'blue',
      imagePosition: 'right',
    },

    // 3. CHALLENGES — white bg, compact cards, all amber, inline CTA
    {
      _type: 'challengeGridSection',
      _key: 'challenge1',
      eyebrow: 'Why this is hard to get right',
      heading: 'The channel is young. The mistakes are already predictable.',
      subtext: 'Four problems account for most of the wasted spend we see when we take over an existing account.',
      headerLayout: 'inline-cta',
      cardStyle: 'compact',
      background: 'white',
      ctaText: 'Book a Strategy Call',
      ctaLink: CONTACT,
      challenges: [
        'Intent is buried mid-conversation — The commercial moment is rarely the first message. Targeting the opening question wastes most of the budget.',
        'Attribution does not look like search — Sessions are long and often end off-platform. Without a measurement plan agreed upfront, results become an argument.',
        'Creative that reads like an ad gets ignored — A placement inside an answer has to be useful in the same sentence it sells. Repurposed display copy fails here.',
        'It cannibalises what you already pay for — Run without controls, the channel buys clicks your brand search was getting for less. That needs watching from day one.',
      ],
      cardColors: ['amber', 'amber', 'amber', 'amber'],
    },

    // 4. WHY CHOOSE US — dark card grid, auto-fit
    {
      _type: 'cardGridSection',
      _key: 'whyus1',
      eyebrow: 'Why choose us for this',
      heading: 'We already own the rest of your search demand',
      headerLayout: 'split',
      style: 'dark',
      darkCardStyle: 'numbered',
      cards: [
        {
          _key: 'w1',
          title: 'One team across search, shopping and assistants',
          description: 'The same people running your paid search run this, so overlap and cannibalisation get caught rather than reported later.',
        },
        {
          _key: 'w2',
          title: 'Measurement agreed before spend',
          description: 'We define what counts as a result, how it is tracked, and what the channel has to beat, in writing, before the first campaign goes live.',
        },
        {
          _key: 'w3',
          title: 'Creative written for conversational placements',
          description: 'Copy that answers the question it appears next to. Tested in small batches rather than shipped as one big idea.',
        },
        {
          _key: 'w4',
          title: 'Senior involvement throughout',
          description: 'A small team, with the people who scoped the work still on the account at month six.',
        },
      ],
    },

    // 5. CTA BAND
    {
      _type: 'ctaSection',
      _key: 'cta1',
      heading: 'Get in early, while the auction is still cheap',
      bodyText: [
        block('b1', 'We will scope a first test against your existing paid search data, so you know what it should cost before you commit budget.'),
      ],
      ctaText: 'Book a Strategy Call',
      ctaLink: CONTACT,
      variant: 'blue',
    },

    // 6. FORMATS — icon card grid, white bg, updated SVG paths
    {
      _type: 'cardGridSection',
      _key: 'formats1',
      eyebrow: 'What we run',
      heading: 'Six ways to buy attention inside the conversation',
      subtext: 'Availability varies by market and objective. We scope the mix around what your account can actually measure.',
      headerLayout: 'split',
      style: 'icon-grid',
      background: 'white',
      cards: [
        {
          _key: 'f1',
          title: 'In-answer sponsored placements',
          description: 'Paid units that appear alongside a generated answer, matched to the question being asked rather than a keyword list.',
          svgPath: 'M4 6h16v9H9l-5 4z M8 10.5h8',
        },
        {
          _key: 'f2',
          title: 'Product and catalogue placements',
          description: 'Structured product data surfaced when someone is comparing options, priced and ranked against your shopping feed.',
          svgPath: 'M5 8h14l-1.2 11H6.2L5 8z M9 8V6a3 3 0 0 1 6 0v2',
        },
        {
          _key: 'f3',
          title: 'Conversational intent targeting',
          description: 'Buying signals mapped from how questions are phrased, so budget goes to the turn where a decision is close.',
          svgPath: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16.2 16.2L21 21 M8.5 11h5 M11 8.5v5',
        },
        {
          _key: 'f4',
          title: 'Assisted-journey retargeting',
          description: 'Re-engaging people who researched in an assistant and left, coordinated with your existing retargeting so you do not pay twice.',
          svgPath: 'M4 12a8 8 0 0 1 13.7-5.6 M20 12a8 8 0 0 1-13.7 5.6 M17 4v3.5h-3.5 M7 20v-3.5h3.5',
        },
        {
          _key: 'f5',
          title: 'Objective-led campaign builds',
          description: 'Separate builds for demand capture, comparison and brand defence, each with its own budget and success metric.',
          svgPath: 'M12 4v16 M4 12h16 M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z',
        },
        {
          _key: 'f6',
          title: 'Creative and landing-page testing',
          description: 'Variants tested against the questions they appear under, with the landing experience treated as part of the ad.',
          svgPath: 'M5 4h14v6H5z M5 14h6v6H5z M15 14h4 M15 18h4',
        },
      ],
    },

    // 7. PROCESS — 4 steps
    {
      _type: 'processStepsSection',
      _key: 'process1',
      eyebrow: 'How we work',
      heading: 'Four steps from first test to steady spend',
      subtext: 'You see the numbers at every stage. Budget only scales when the unit economics hold.',
      headerLayout: 'split',
      containerStyle: 'unified',
      columns: 4,
      steps: [
        { _key: 'p1', stepTitle: 'Audit and opportunity sizing', stepDescription: 'We review your paid search and shopping data to find the questions worth buying, and what a click should be worth.' },
        { _key: 'p2', stepTitle: 'Measurement and build', stepDescription: 'Tracking, objectives and account structure set up first, then campaigns built against them.' },
        { _key: 'p3', stepTitle: 'Controlled test', stepDescription: 'A capped test across two or three placement types, with creative variants, run long enough to read.' },
        { _key: 'p4', stepTitle: 'Scale and report', stepDescription: 'Budget moves to what holds up. Monthly reporting covers what changed and what we are changing next.' },
      ],
    },

    // 8. STATS / RESULTS — white bg, split layout, bodyText instead of warningText
    {
      _type: 'statsSection',
      _key: 'stats1',
      eyebrow: 'Results',
      heading: 'What we report on',
      layout: 'split',
      background: 'white',
      bodyText: 'Placeholder figures. Real client results to be supplied before this page goes live.',
      stats: [
        { _key: 'n1', value: 'Placeholder', label: 'Tracked from campaign one', isPlaceholder: true },
        { _key: 'n2', value: 'Placeholder', label: 'Benchmarked before you spend', isPlaceholder: true },
        { _key: 'n3', value: 'Placeholder', label: 'Measured every month', isPlaceholder: true },
        { _key: 'n4', value: 'Placeholder', label: 'Scoped before we launch', isPlaceholder: true },
      ],
    },
  ]

  await client
    .patch(PAGE_ID)
    .set({
      pageBuilder,
      faqEyebrow: 'Before you ask',
      faqHeading: 'Questions we get about ChatGPT Ads',
    })
    .commit()

  console.log('✓ pageBuilder updated with 8 sections + FAQ heading/eyebrow')

  const final = await client.fetch(
    `*[_id == $id][0]{ "sections": pageBuilder[]{ _type, _key }, "faqCount": count(relatedFaqs), faqEyebrow, faqHeading }`,
    { id: PAGE_ID },
  )
  console.log(`\nVerification:`)
  for (const s of final.sections) {
    console.log(`  ${s._key}: ${s._type}`)
  }
  console.log(`  FAQs linked: ${final.faqCount}`)
  console.log(`  faqEyebrow: ${final.faqEyebrow}`)
  console.log(`  faqHeading: ${final.faqHeading}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
