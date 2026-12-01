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

const WHY_IMAGE_REF = 'image-79cf7aebecbf3f2f00bc21e77a7a347c328ae9c6-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  seo: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  ads: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  social: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
  content: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  email: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  website: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  analytics: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Discovery & Goal Setting', body: 'We learn about your business, customers, offers and goals, and agree how success will be measured.' },
  { title: 'Audit & Opportunity Analysis', body: 'We review your website, search presence, ads and competitors to find the biggest opportunities.' },
  { title: 'Strategy & Channel Plan', body: 'We choose the channels, priorities and budget guidance that fit your goals.' },
  { title: 'Execution Across Channels', body: 'We run SEO, ads, content, social, email and website work according to the plan.' },
  { title: 'Reporting & Optimization', body: 'We report on results regularly and refine the plan based on performance.' },
]
const sharedDiff = [
  'One team across search, ads, content and web.',
  'Strategy before execution.',
  'Senior team involvement on every account.',
  'Channels chosen around your goals.',
  'Transparent reporting.',
  'Focus on enquiries and measurable growth.',
]
const sharedCards = [
  { title: 'SEO & Local SEO', description: 'Improve organic visibility and local search presence.', svgPath: SVG.seo, featured: true },
  { title: 'Google Ads & Paid Search', description: 'Run search, shopping and display campaigns tied to your goals.', svgPath: SVG.ads, featured: false },
  { title: 'Social Media Marketing', description: 'Plan content and campaigns across relevant social platforms.', svgPath: SVG.social, featured: false },
  { title: 'Content Marketing', description: 'Create content that answers customer questions and supports search.', svgPath: SVG.content, featured: false },
  { title: 'Email Marketing', description: 'Build campaigns and automation to keep customers engaged.', svgPath: SVG.email, featured: false },
  { title: 'Website Design & Development', description: 'Build and improve websites designed to convert.', svgPath: SVG.website, featured: false },
  { title: 'Analytics & Reporting', description: 'Track performance and report on what drives results.', svgPath: SVG.analytics, featured: false },
]

const HERO = [
  'Looking for a marketing agency in {L} that covers search, ads, content and web? High Horse works with businesses to build a visible, trusted and measurable digital presence.',
  'From SEO and Google Ads to content, social media, email and website work, we plan and run marketing around your goals, with clear reporting.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} grow with marketing that is planned, connected and measured. We start with your goals, choose the channels that fit, and report on what the work delivers.`
const baseFaqs = (loc: string) => [
  { question: 'What does a marketing agency do?', answer: 'A marketing agency plans and runs marketing activities for businesses, such as SEO, advertising, content, social media, email and website work, and reports on the results.' },
  { question: `Why should I hire a marketing agency in ${loc}?`, answer: 'An agency brings multiple skills and a structured approach, so you do not have to manage separate freelancers or learn every channel yourself.' },
  { question: `What marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers SEO, Google Ads and paid media, social media marketing, content marketing, email marketing, website design and development, analytics and reporting.' },
  { question: 'Will you work with my existing team or vendors?', answer: 'Yes. We can work alongside your in-house team or other vendors and coordinate on shared goals.' },
  { question: 'How long does it take to see results?', answer: 'Paid campaigns can show early signals within weeks, while SEO and content usually take several months. Timelines depend on your market, competition and starting point.' },
  { question: `How much do marketing agency services cost in ${loc}?`, answer: 'Pricing depends on the services, scope and budget. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Marketing Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Search, Ads, Content & Web in One Team', 'Plans Built Around Your Goals', 'Clear, Regular Reporting'],
    heroCtaText: 'Get a Free Marketing Consultation',
    heroPhoneCtaText: 'Talk to Our Marketing Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Marketing Agency',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Marketing Process',
    processHeading: 'Our Proven Process for Connected, Measurable Marketing',
    processSubtext: 'Good marketing starts with clear goals and a plan. Our process moves from understanding your business to running and improving the work.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Services – A Marketing Partner Focused on Real Business Growth',
    choiceSubtext: 'At High Horse, we believe marketing should connect to enquiries and growth. We choose channels around your goals, not around what we prefer to sell.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Marketing agency campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Multi-channel marketing performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Marketing Solutions to Build Visibility and Generate Enquiries',
    servicesSubtext: 'Every business needs a different mix of marketing. Our services cover the main channels that bring visibility, traffic and enquiries.',
    serviceCards: sharedCards.map((c, i) => ({ _key: `svc${i}`, title: c.title, description: c.description, svgPath: c.svgPath, featured: c.featured })),
    servicesAdditionalBlocks: [],
    servicesAdditionalCta: '',
    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: p.industriesParagraphs,
    industries: p.industries,
    faqHeading: p.faqHeading,
    faqs: p.faqs.map((f, i) => ({ _key: `faq${i + 1}`, question: f.question, answer: f.answer })),
  }
}

const rajouriGarden: PageData = {
  location: 'Rajouri Garden, Delhi', slug: 'marketing-agency-rajouri-garden-delhi',
  metaTitle: 'Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Grow with connected marketing from a marketing agency in Rajouri Garden. SEO, ads, content and web with High Horse.',
  heroHeadline: 'Marketing Agency in Rajouri Garden to Grow with Connected Marketing',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden businesses often start with one channel, such as a Google profile or social page, and add others over time. A marketing agency can connect these channels so each supports the others.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'What marketing services does a marketing agency offer in Rajouri Garden?', answer: 'Typically SEO, Google Ads, social media, content, email, website work and analytics. High Horse plans the combination that fits your goals and budget.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'marketing-agency-delhi',
  metaTitle: 'Marketing Agency in Delhi | High Horse',
  metaDescription: 'Get search, ads, content and web from a marketing agency in Delhi. Strategy and execution with High Horse.',
  heroHeadline: 'Marketing Agency in Delhi for Search, Ads, Content and Web in One Team',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi businesses face competition in every channel, from search to social. An agency with search, ads, content and web skills can plan the mix and keep messaging consistent.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'How do I choose the right marketing agency in Delhi?', answer: 'Look for clear strategy, relevant experience, transparent reporting and a team that explains what they will do and why. Ask for examples and how success will be measured.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'marketing-agency-greater-noida',
  metaTitle: 'Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Support your growth with a marketing agency in Greater Noida. Multi-channel marketing with High Horse.',
  heroHeadline: 'Marketing Agency in Greater Noida to Support Your Growth Across Channels',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Growing businesses in Greater Noida often need marketing help across several areas at once, from launching a website to building search visibility. A single agency can coordinate them.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can a marketing agency handle my website and marketing together?', answer: 'Yes. High Horse offers website design, development and maintenance alongside SEO, ads, content and social media, so the pieces work together.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'marketing-agency-ghaziabad',
  metaTitle: 'Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Bring your marketing together with a marketing agency in Ghaziabad. One plan, one team with High Horse.',
  heroHeadline: 'Marketing Agency in Ghaziabad to Bring Your Marketing Together',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Many Ghaziabad businesses manage marketing in pieces, with separate freelancers for design, ads and SEO. A single agency can bring them together under one plan and one report.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Do I have to sign a long-term contract?', answer: 'Contract terms depend on the services and are agreed in advance. We explain scope, deliverables and notice terms before you commit.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'marketing-agency-faridabad',
  metaTitle: 'Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Build visibility with a marketing agency in Faridabad. Websites, SEO and campaigns with High Horse.',
  heroHeadline: 'Marketing Agency in Faridabad to Build Visibility for Local and Wider Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and traders in Faridabad often need a stronger online presence for both local and wider buyers. A marketing agency can build the website, search visibility and campaigns together.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you market a B2B or manufacturing business?', answer: 'Yes. We plan marketing for B2B businesses around buyer research, search visibility, content and lead follow-up.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'marketing-agency-gurugram',
  metaTitle: 'Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Stand out with a marketing agency in Gurugram. Strategy, campaigns and reporting with High Horse.',
  heroHeadline: 'Marketing Agency in Gurugram to Stand Out in a Competitive Market',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram businesses compete for visibility with national and global brands. An agency can help you position your brand, reach the right audience and measure what drives enquiries.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How will I know whether the marketing is working?', answer: 'We agree goals and KPIs at the start, set up tracking and share regular reports on traffic, enquiries and campaign performance where tracking is available.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'marketing-agency-noida',
  metaTitle: 'Marketing Agency in Noida | High Horse',
  metaDescription: 'Keep pace with your growth with a marketing agency in Noida. Flexible, multi-channel marketing with High Horse.',
  heroHeadline: 'Marketing Agency in Noida to Keep Pace with Your Growth',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Fast-moving Noida startups and brands need marketing that can keep pace with product and growth changes. An agency with multiple skills can adjust channels as priorities shift.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different customers and sales cycles, so we plan marketing around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can you start with one service and add more later?', answer: 'Yes. Many clients start with one channel, such as SEO or Google Ads, and add services as results and priorities develop.' }],
}

const allPages = [rajouriGarden, delhi, greaterNoida, ghaziabad, faridabad, gurugram, noida]

async function main() {
  for (const p of allPages) {
    const existing = await client.fetch(`*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`, { slug: p.slug })
    const doc = buildPage(p)
    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${p.location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${p.location} (${created._id})`)
    }
  }
  console.log('\n7 Marketing Agency location pages seeded.')

  const serviceName = 'Marketing Agency'
  const existingDefaults = await client.fetch(
    `*[_type == "serviceImageDefaults" && serviceName == $serviceName][0]{ _id }`,
    { serviceName }
  )
  const defaultsDoc = {
    _type: 'serviceImageDefaults' as const,
    serviceName,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    showcaseImage1: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
    showcaseImage2: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
  }
  if (existingDefaults) {
    const { _type: _, ...patchFields } = defaultsDoc
    await client.patch(existingDefaults._id).set(patchFields).commit()
    console.log(`\nUpdated serviceImageDefaults for "${serviceName}" (${existingDefaults._id})`)
  } else {
    const created = await client.create(defaultsDoc)
    console.log(`\nCreated serviceImageDefaults for "${serviceName}" (${created._id})`)
  }

  console.log('\nVerifying image slots...')
  for (const p of allPages) {
    const page = await client.fetch(`*[_type == "serviceLocationPage" && slug.current == $slug][0]{ "whyImage": defined(whyImage.asset._ref), "showcase1": defined(projectShowcases[0].image.asset._ref), "showcase2": defined(projectShowcases[1].image.asset._ref) }`, { slug: p.slug })
    const ok = page?.whyImage && page?.showcase1 && page?.showcase2
    console.log(`  ${p.location}: whyImage=${page?.whyImage}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${ok ? '✓' : '✗ MISSING'}`)
  }
  console.log('\nOfficial URLs:')
  for (const p of allPages) { console.log(`https://www.highhorse.in/${p.slug}`) }
}

main().catch((err) => { console.error(err); process.exit(1) })
