import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-11-25',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const PPC_PROCESS_STEPS = [
  { title: 'Understanding Your Business', body: 'Analyse your audience and competitors.' },
  { title: 'Keyword Strategy Development', body: 'Build campaigns around high-intent searches.' },
  { title: 'Campaign Launch', body: 'Deploy ads with targeting and budgets.' },
  { title: 'Continuous Optimization', body: 'Improve results through ongoing testing and refinement.' },
]

const PPC_SERVICE_CARDS = [
  { title: 'Search Ads', description: 'Reach people actively searching for your products or services on Google and Bing.', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8', featured: true },
  { title: 'Display Ads', description: 'Show visual ads across websites and apps to build awareness and keep your brand visible.', svgPath: 'M3 4h18v12H3z M8 20h8 M12 16v4 M7 8h5v4H7z M15 8h2 M15 11h2', featured: false },
  { title: 'Remarketing Ads', description: "Reconnect with people who visited your website but didn't take action.", svgPath: 'M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4', featured: false },
  { title: 'Shopping Ads', description: 'Promote products in search results with images and pricing to help customers compare.', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7', featured: false },
  { title: 'Social Ads', description: 'Reach audiences on Facebook, Instagram, and LinkedIn to generate leads, traffic, and visibility.', svgPath: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18.5 14.8c1.6.9 2.7 2.6 3 5.2', featured: false },
  { title: 'Lead Ads', description: 'Capture enquiries through forms and calls.', svgPath: 'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h3', featured: false },
  { title: 'Performance Ads', description: 'Run automated campaigns across platforms to improve reach and efficiency through data-led optimization.', svgPath: 'M13 3L5 13h6l-1 8 8-10h-6z', featured: false },
]

const PPC_DIFFERENTIATORS = [
  'Campaigns are built using keyword research, audience insights, and competitor analysis.',
  'Campaigns are managed by specialists using platform knowledge and bidding strategies.',
  'Clear reporting on leads, clicks, cost efficiency, and ROI.',
  'Campaigns are designed around meaningful business outcomes.',
  'Ongoing improvements help maximise campaign performance.',
  'Regular updates, insights, and expert guidance.',
]

const SHARED_INDUSTRIES = [
  'E-commerce & D2C Brands', 'Healthcare & Doctors', 'Education & EdTech',
  'Real Estate & Property Developers', 'Fashion & Apparel', 'Jewellery & Luxury Goods',
  'Technology & SaaS', 'Manufacturing & Industrial', 'Finance & Lending',
  'Hospitality & Travel', 'Food & Beverage', 'Automobile & Auto Parts',
  'Beauty & Personal Care', 'Consumer Electronics', 'Home Decor & Interior Brands',
  'Fitness & Wellness', 'Solar & Renewable Energy', 'NGOs & Non-Profits',
  'Legal & Consulting Services', 'Media & Entertainment',
]

const WHY_IMAGE_REF = 'image-2bef77d306b65f173498b7009549fb95e1512c33-2250x1680-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroParagraph2: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'PPC Advertising Management Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `PPC Advertising Management in ${L}`,
    heroHeadline: `Own The Top Spot For High-Intent Keywords in ${L}`,
    heroHighlight: 'High-Intent Keywords',
    heroParagraphs: [
      'Reach customers when they search with high-performance PPC campaigns. Our Google Ads management captures top keyword positions, driving qualified traffic, leads, and measurable business growth.',
      cfg.heroParagraph2,
    ],
    heroPoints: [
      'Appear for High-Intent Searches',
      'Get Instant Top Visibility',
      'Spend Smarter, Drive Conversions',
    ],
    heroCtaText: 'Talk to a PPC Expert',
    heroPhoneCtaText: 'Talk to Our PPC Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get a PPC Strategy',

    whyEyebrow: 'Why PPC Advertising',
    whyHeading: `Looking for a Team That Helps You Spend Less and Get More From Your Ads in ${L}?`,
    whyParagraphs: [
      "PPC advertising can generate leads quickly—but only when done right. Many businesses invest in ads but fail to see results due to poor strategy and lack of optimization.",
      'Our PPC management services connect your business with people already searching for solutions. Through keyword targeting, smart bidding, and continuous optimization, we work to make your ads relevant to the searches that matter.',
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our PPC Process',
    processHeading: 'A Structured Process Designed to Maximize Campaign Performance',
    processSubtext: 'Our structured process combines audience analysis, keyword strategy, smart campaign setup, and continuous performance tracking to maximize visibility and lead generation.',
    processSteps: PPC_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'High Horse Is the PPC Partner Businesses Trust for Growth',
    choiceSubtext: cfg.heroParagraph2,
    differentiators: PPC_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – PPC ads growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – PPC ads results in ${L}`,
      },
    ],

    servicesHeading: 'Complete PPC Services That Fix Everything',
    servicesSubtext: 'Every business has different advertising requirements. Our PPC solutions cover multiple campaign formats across search, display, social, and shopping to generate leads, drive traffic, and support measurable growth.',
    serviceCards: PPC_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to improve their PPC advertising strategy, capture high-intent traffic, and achieve measurable lead and sales growth.`,
      'Our experience across different sectors helps us understand unique customer search behaviour, competitive landscapes, and conversion paths. We develop tailored PPC campaigns that align with your services, target audience, and business objectives.',
      'From emerging startups to established enterprises, we help businesses strengthen their paid advertising presence through data-driven campaign management, keyword optimization, and performance-focused strategies.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About PPC Advertising Management in ${L}`,
    faqs: [
      { _key: 'faq1', question: 'How quickly can search ads generate results?', answer: 'Search ads can start generating traffic and leads shortly after launch. Results depend on competition, budget, targeting, landing-page experience, and conversion tracking.' },
      { _key: 'faq2', question: 'Do search ads work for small businesses?', answer: 'Yes. Search ads can work for businesses of different sizes when campaigns are properly targeted, measured, and optimised.' },
      { _key: 'faq3', question: 'How do you measure search campaign success?', answer: 'Campaign performance is measured using conversions, cost per lead, and overall return on advertising investment.' },
      { _key: 'faq4', question: 'How much budget is required for search ads?', answer: 'Budget depends on industry competition, keyword costs, and overall campaign objectives.' },
      { _key: 'faq5', question: 'Which platforms do you manage search ads on?', answer: 'High Horse manages campaigns on major search advertising platforms including Google and Microsoft.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'ppc-advertising-management-rajouri-garden-delhi',
    metaTitle: 'PPC Advertising Management in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Rajouri Garden, Delhi. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Reach nearby customers searching for local products and services. Structure campaigns around your real service areas, local intent, calls, and enquiries.',
  },
  {
    location: 'Delhi',
    slug: 'ppc-advertising-management-delhi',
    metaTitle: 'PPC Advertising Management in Delhi | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Delhi. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Reach customers across Delhi actively searching for solutions. Organise campaigns around service areas, customer intent, keyword competition, and commercial priorities.',
  },
  {
    location: 'Greater Noida',
    slug: 'ppc-advertising-management-greater-noida',
    metaTitle: 'PPC Advertising Management in Greater Noida | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Greater Noida. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Reach people researching education, real estate, healthcare, retail, and professional services. Target genuine service coverage and searches that signal commercial intent.',
  },
  {
    location: 'Ghaziabad',
    slug: 'ppc-advertising-management-ghaziabad',
    metaTitle: 'PPC Advertising Management in Ghaziabad | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Ghaziabad. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Connect with people already searching for products and services in Ghaziabad. Use local coverage and search-term reviews to reduce irrelevant traffic.',
  },
  {
    location: 'Faridabad',
    slug: 'ppc-advertising-management-faridabad',
    metaTitle: 'PPC Advertising Management in Faridabad | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Faridabad. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Help manufacturers, retailers, service providers, and professional firms reach people looking for their offerings. Align targeting, ads, and landing pages with business goals.',
  },
  {
    location: 'Gurugram',
    slug: 'ppc-advertising-management-gurugram',
    metaTitle: 'PPC Advertising Management in Gurugram | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Gurugram. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Reach potential customers in a competitive market. Consider B2B and consumer search behaviour, keyword competition, service areas, and conversion value.',
  },
  {
    location: 'Noida',
    slug: 'ppc-advertising-management-noida',
    metaTitle: 'PPC Advertising Management in Noida | High Horse',
    metaDescription: 'Grow your business with PPC advertising management in Noida. High Horse builds and optimizes paid campaigns to capture high-intent traffic, generate leads, and improve ROI.',
    heroParagraph2: 'Connect technology, education, healthcare, professional services, and retail businesses with people searching for relevant solutions.',
  },
]

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  for (const cfg of pages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: cfg.slug },
    )

    const doc = buildPage(cfg)

    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${cfg.location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${cfg.location} (${created._id})`)
    }
  }

  console.log('\n7 PPC Advertising Management location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
