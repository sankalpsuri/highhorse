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

const SEARCH_ADS_PROCESS_STEPS = [
  { title: 'Business Understanding', body: 'Analyse your industry, target audience, and competitors.' },
  { title: 'Keyword Strategy Development', body: 'Identify relevant keywords and build campaign structure based on user search intent.' },
  { title: 'Campaign Launch and Setup', body: 'Create ads, set budgets, configure targeting, and launch campaigns after necessary checks.' },
  { title: 'Continuous Optimization', body: 'Monitor campaign data and optimise keywords, ads, and bids.' },
]

const SEARCH_ADS_SERVICE_CARDS = [
  { title: 'Responsive Search Ads', description: 'Test different headlines and descriptions to deliver relevant messages to users searching for your services.', svgPath: 'M4 5h16v14H4z M8 9h8 M8 12.5h5 M17 14l-2 2.5h4z', featured: true },
  { title: 'Call Ads', description: 'Mobile-focused ads designed to generate direct phone calls from potential customers.', svgPath: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', featured: false },
  { title: 'Dynamic Search Ads', description: 'Ads generated using website content to help capture additional search traffic.', svgPath: 'M13 3L5 13h6l-1 8 8-10h-6z', featured: false },
  { title: 'Brand Search Ads', description: 'Target searches for your business name so users can find your official business presence.', svgPath: 'M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z M9 12l2 2 4-4', featured: false },
  { title: 'Competitor Targeting Ads', description: 'Target users searching for competitor brands and present your business as an alternative, subject to platform policies.', svgPath: 'M7 4v16 M17 4v16 M3 8l4-4 4 4 M13 16l4 4 4-4', featured: false },
  { title: 'Local Search Ads', description: 'Promote your business to nearby customers searching for services in your area.', svgPath: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', featured: false },
  { title: 'Lead Generation Search Ads', description: 'Capture enquiries, form submissions, and service requests.', svgPath: 'M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h3', featured: false },
  { title: 'High-Intent Keyword Campaigns', description: 'Focus on purchase-ready search terms that attract users ready to take action.', svgPath: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-4-4 M8.5 11h5 M11 8.5v5', featured: false },
]

const SEARCH_ADS_DIFFERENTIATORS = [
  'Campaigns built using keyword research, competitor analysis, and audience insights.',
  'Experienced specialists managing campaigns with bidding strategies and platform expertise.',
  'Reports show clicks, leads, cost efficiency, and return on advertising investment.',
  'Campaigns are optimised to generate leads, sales, and meaningful outcomes.',
  'Regular monitoring helps improve ads, keywords, and bids.',
  'Regular communication, strategy updates, and performance insights.',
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

const WHY_IMAGE_REF = 'image-4756df4c39c905b4b66418ebbeee50ba247af13d-2091x1170-jpg'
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
    service: 'Search Ads Management Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Search Ads Management in ${L}`,
    heroHeadline: `Search Ads That Bring Customers When They Are Ready to Buy in ${L}`,
    heroHighlight: 'Ready to Buy',
    heroParagraphs: [
      'Reach people actively searching for your products or services. Our search ads campaigns focus on high-intent keywords, smart bidding, and measurable growth.',
      cfg.heroParagraph2,
    ],
    heroPoints: [
      'Reach High-Intent Customers Ready to Act',
      'Instant Visibility on Google Search Results',
      'Measurable Leads, Sales & Campaign Performance',
    ],
    heroCtaText: 'Start Your Campaign',
    heroPhoneCtaText: 'Talk to Our Search Ads Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Start Your Campaign',

    whyEyebrow: 'Why Search Ads',
    whyHeading: `Why Search Ads Matter for Businesses in ${L}`,
    whyParagraphs: [
      'Search ads are one of the fastest ways to generate leads and sales online. Without the right strategy, businesses can spend large budgets without seeing meaningful results. High Horse focuses on connecting businesses with high-intent customers through keyword research, audience targeting, and continuous campaign optimization.',
      'Whether your goal is more leads, ecommerce sales, or website traffic, campaigns are designed around measurable performance and scalable growth.',
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Search Ads Process',
    processHeading: 'A Structured Process Designed to Maximize Campaign Performance',
    processSubtext: 'Our process ensures every search advertising campaign is strategically planned, launched carefully, and continuously optimized for better results.',
    processSteps: SEARCH_ADS_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'Why Businesses Choose High Horse for Search Ads',
    choiceSubtext: cfg.heroParagraph2,
    differentiators: SEARCH_ADS_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – search ads growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – search ads results in ${L}`,
      },
    ],

    servicesHeading: 'Search Ads Campaign Types We Manage',
    servicesSubtext: 'Every business has different advertising requirements. Our search advertising solutions cover multiple campaign formats to improve visibility, attract qualified traffic, and support lead and sales growth.',
    serviceCards: SEARCH_ADS_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to improve their search ads strategy, attract high-intent customers, and achieve measurable lead and sales growth.`,
      'Our experience across different sectors helps us understand unique customer search behaviour, competitive landscapes, and conversion paths. We develop tailored search campaigns that align with your services, target audience, and business objectives.',
      'From emerging startups to established enterprises, we help businesses strengthen their paid search presence through data-driven campaign management, keyword optimization, and performance-focused strategies.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Search Ads Management in ${L}`,
    faqs: [
      { _key: 'faq1', question: 'How quickly can search ads generate results?', answer: 'Search ads can start generating traffic and leads shortly after campaigns are launched. Lead quality and volume depend on competition, budget, targeting, landing-page experience, and conversion tracking.' },
      { _key: 'faq2', question: 'How much budget is required for search ads?', answer: 'Budget depends on industry competition, keyword costs, and campaign objectives. Set it using expected click costs, conversion rates, and the value of a qualified lead.' },
      { _key: 'faq3', question: 'Which platforms do you manage search ads on?', answer: 'High Horse manages campaigns on major search advertising platforms including Google and Microsoft.' },
      { _key: 'faq4', question: 'Do search ads work for small businesses?', answer: 'Yes. Search ads can support businesses of different sizes when campaigns are properly targeted, measured, and optimised.' },
      { _key: 'faq5', question: 'How do you measure search campaign success?', answer: 'Campaign performance is measured using conversions, cost per lead, and overall return on advertising investment.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'search-ads-management-rajouri-garden-delhi',
    metaTitle: 'Search Ads Management in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Rajouri Garden, Delhi. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Reach nearby customers searching for your products or services. Plan around your real service area, local search intent, calls, and enquiries.',
  },
  {
    location: 'Delhi',
    slug: 'search-ads-management-delhi',
    metaTitle: 'Search Ads Management in Delhi | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Delhi. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Reach customers across Delhi who are actively searching for relevant products and services. Structure campaigns around service areas, search intent, and distinct audience needs.',
  },
  {
    location: 'Greater Noida',
    slug: 'search-ads-management-greater-noida',
    metaTitle: 'Search Ads Management in Greater Noida | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Greater Noida. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Connect with people researching education, real estate, healthcare, retail, and professional services. Target the areas you serve and searches that signal genuine interest.',
  },
  {
    location: 'Ghaziabad',
    slug: 'search-ads-management-ghaziabad',
    metaTitle: 'Search Ads Management in Ghaziabad | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Ghaziabad. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Reach potential customers already searching for specific products, services, or solutions. Separate high-intent searches from broad research queries.',
  },
  {
    location: 'Faridabad',
    slug: 'search-ads-management-faridabad',
    metaTitle: 'Search Ads Management in Faridabad | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Faridabad. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Help manufacturers, retailers, service providers, and professional firms reach people looking for their offerings. Align keywords, location targeting, ads, and landing pages.',
  },
  {
    location: 'Gurugram',
    slug: 'search-ads-management-gurugram',
    metaTitle: 'Search Ads Management in Gurugram | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Gurugram. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Promote specialised services and capture demand in a competitive market. Consider B2B and consumer search behaviour, service areas, and conversion value.',
  },
  {
    location: 'Noida',
    slug: 'search-ads-management-noida',
    metaTitle: 'Search Ads Management in Noida | High Horse',
    metaDescription: 'Reach high-intent customers with Search Ads management in Noida. High Horse builds and optimizes paid search campaigns to support leads, sales, and measurable growth.',
    heroParagraph2: 'Connect technology, education, healthcare, professional service, and retail businesses with people searching for relevant solutions. Use relevant keyword groups and location targeting.',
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

  console.log('\n7 Search Ads Management location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
