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

const WHY_IMAGE_REF = 'image-58309fb427322f936c80118f48c8bf7e35d96a0b-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  discovery: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  research: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
  journey: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  channel: 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3',
  messaging: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  budget: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  measurement: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Business & Goal Discovery', body: 'We learn about your business, offers, customers and goals, and review your current marketing.' },
  { title: 'Market, Audience & Competitor Research', body: 'We research your audience, search demand and competitors to find opportunities and gaps.' },
  { title: 'Channel Strategy & Funnel Planning', body: 'We choose the channels and plan the customer journey from awareness to enquiry or purchase.' },
  { title: 'Roadmap, Budget & KPI Setup', body: 'We set priorities, budget guidance, timelines and the KPIs you will use to measure progress.' },
  { title: 'Execution Support & Review', body: 'We support execution, or hand the plan to your team, and review results to update the strategy.' },
]
const sharedDiff = [
  'Strategy tied to your business goals.',
  'Research-based, not template-based.',
  'Clear channel and budget recommendations.',
  'Funnel and customer journey thinking.',
  'Defined KPIs and measurement plan.',
  'Support from planning to execution.',
]
const sharedCards = [
  { title: 'Business & Goal Discovery', description: 'Define goals, offers and priorities before planning channels.', svgPath: SVG.discovery, featured: true },
  { title: 'Market & Competitor Analysis', description: 'Research your market, search demand and competitors.', svgPath: SVG.research, featured: false },
  { title: 'Audience & Customer Journey Mapping', description: 'Understand who your customers are and how they decide.', svgPath: SVG.journey, featured: false },
  { title: 'Channel Strategy', description: 'Plan the mix of SEO, ads, social, content and email that fits your goals.', svgPath: SVG.channel, featured: false },
  { title: 'Content & Messaging Strategy', description: 'Define the messages and content that support each stage of the journey.', svgPath: SVG.messaging, featured: false },
  { title: 'Budget & KPI Planning', description: 'Set budget guidance and the KPIs for each channel.', svgPath: SVG.budget, featured: false },
  { title: 'Measurement & Reporting Framework', description: 'Plan tracking and reporting so you can see what works.', svgPath: SVG.measurement, featured: false },
]

const HERO = [
  'Not sure where to focus your marketing budget? High Horse provides digital marketing strategy services in {L} to help businesses define goals, understand their audience and plan the channels, content and measurement that support growth.',
  'From market and competitor research to channel planning, funnel design and a clear roadmap, we build a strategy around your business, not a generic template.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} plan before they spend. We review your market, audience and current marketing, then build a roadmap that sets priorities, channels and measurement, so every activity has a purpose.`
const baseFaqs = (loc: string) => [
  { question: 'What is a digital marketing strategy?', answer: 'It is a plan that defines your marketing goals, audiences, channels, messaging, budget and measurement, so your activities work together towards business results.' },
  { question: `Why is a digital marketing strategy important for businesses in ${loc}?`, answer: 'A strategy helps you spend on the right channels, avoid scattered efforts and measure what works, which matters in competitive markets.' },
  { question: `What digital marketing strategy services does High Horse provide in ${loc}?`, answer: 'High Horse offers business and goal discovery, market and competitor analysis, audience and journey mapping, channel strategy, content and messaging planning, budget and KPI planning and measurement frameworks.' },
  { question: 'How long does it take to build a strategy?', answer: 'It depends on your business size and available data. We agree a timeline after the first discovery call.' },
  { question: 'Can you guarantee results from the strategy?', answer: 'No one can guarantee results. A strategy improves your chances by setting clear priorities, and results depend on execution, budget, competition and market conditions.' },
  { question: `How much do digital marketing strategy services cost in ${loc}?`, answer: 'Pricing depends on the scope, research depth and deliverables. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Digital Marketing Strategy',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Digital Marketing Strategy Services in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Digital Marketing Strategy',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Goal-Based Marketing Roadmaps', 'Channel & Budget Planning', 'Measurement & Reporting Framework'],
    heroCtaText: 'Get a Free Strategy Consultation',
    heroPhoneCtaText: 'Talk to Our Strategy Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Digital Marketing Strategy',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Strategy Process',
    processHeading: 'Our Proven Digital Marketing Strategy Process',
    processSubtext: 'A good strategy starts with understanding the business and ends with a plan the team can act on. Our process moves from discovery to a clear roadmap.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than a Plan – A Strategy You Can Act On',
    choiceSubtext: 'At High Horse, we believe a strategy should lead to action. We keep it practical, tied to your goals and clear about what to do first.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Digital marketing strategy results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Marketing roadmap and channel planning in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Strategy Solutions to Guide Your Marketing',
    servicesSubtext: 'Every business needs a different plan. Our strategy solutions cover the research, planning and measurement that guide your marketing.',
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
  location: 'Rajouri Garden, Delhi', slug: 'digital-marketing-strategy-services-rajouri-garden-delhi',
  metaTitle: 'Digital Marketing Strategy Services in Rajouri Garden | High Horse',
  metaDescription: 'Plan your marketing with purpose: digital marketing strategy in Rajouri Garden. Research, roadmap and KPIs with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Rajouri Garden to Plan Your Marketing with Purpose',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Businesses in Rajouri Garden often try several marketing channels at once without a clear plan. A strategy helps decide where to start, what to measure and how much to spend.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Is a digital marketing strategy useful for a small business in Rajouri Garden?', answer: 'Yes. A small business benefits from knowing where to focus limited budget and time. We keep the strategy practical and sized to your resources.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'digital-marketing-strategy-services-delhi',
  metaTitle: 'Digital Marketing Strategy Services in Delhi | High Horse',
  metaDescription: 'Focus on the channels that matter: digital marketing strategy in Delhi. Channel and budget planning with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Delhi to Focus on the Channels That Matter',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi is a large, competitive market where every channel is crowded. A clear strategy helps you focus on the audiences and channels that matter most for your business.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'How is a strategy different from running campaigns?', answer: 'A strategy decides goals, audiences, channels, budget and measurement. Campaigns are the activities that carry it out. Without a strategy, campaigns can lack direction.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'digital-marketing-strategy-services-greater-noida',
  metaTitle: 'Digital Marketing Strategy Services in Greater Noida | High Horse',
  metaDescription: 'Plan growth in stages with digital marketing strategy in Greater Noida. Staged roadmaps with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Greater Noida to Plan Growth in Stages',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['New and growing businesses in Greater Noida need to build awareness while managing budgets carefully. A staged strategy helps prioritise the channels that fit each growth stage.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you help a new business in Greater Noida plan its marketing?', answer: 'Yes. We can build a staged plan covering your brand foundations, priority channels and early measurement, then update it as the business grows.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'digital-marketing-strategy-services-ghaziabad',
  metaTitle: 'Digital Marketing Strategy Services in Ghaziabad | High Horse',
  metaDescription: 'Combine channels with a clear plan: digital marketing strategy in Ghaziabad. Funnels, channels and KPIs with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Ghaziabad to Combine Channels with a Clear Plan',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses can use a strategy to decide how to combine local visibility, paid ads and content, and how to measure what each brings in.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'What do I receive at the end of a strategy engagement?', answer: 'Typically a written strategy covering goals, audience insights, channel recommendations, budget guidance, KPIs and a roadmap. The exact deliverables are agreed at the start.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'digital-marketing-strategy-services-faridabad',
  metaTitle: 'Digital Marketing Strategy Services in Faridabad | High Horse',
  metaDescription: 'Plan for long sales cycles with digital marketing strategy in Faridabad. Buyer journey and channel planning with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Faridabad to Plan Marketing for Long Sales Cycles',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and B2B companies in Faridabad often have long sales cycles that need more than one channel. A strategy maps how search, content and follow-up work together.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you plan marketing for a B2B business with long sales cycles?', answer: 'Yes. We map the buyer journey, plan content and follow-up for each stage, and recommend channels suited to B2B decision-making.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'digital-marketing-strategy-services-gurugram',
  metaTitle: 'Digital Marketing Strategy Services in Gurugram | High Horse',
  metaDescription: 'Position your brand with digital marketing strategy in Gurugram. Positioning and channel planning with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Gurugram to Position Your Brand with Clarity',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram businesses compete for the attention of professional and corporate audiences. A strategy helps position your brand clearly and choose channels that reach decision-makers.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Do you also execute the strategy?', answer: 'We can. High Horse offers SEO, paid ads, content, social media, email and website services, so we can carry out the plan or hand it to your team.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'digital-marketing-strategy-services-noida',
  metaTitle: 'Digital Marketing Strategy Services in Noida | High Horse',
  metaDescription: 'Tie tests to goals with digital marketing strategy in Noida. KPIs and measurement plans with High Horse.',
  heroHeadline: 'Digital Marketing Strategy Services in Noida to Tie Every Test to a Clear Goal',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Strategy Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Technology and ecommerce brands in Noida often move fast and test many tactics. A strategy keeps experiments tied to goals and gives you a way to measure what works.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different customers and sales cycles, so we build the strategy around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Strategy Services in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'How do you measure whether the strategy is working?', answer: 'We agree KPIs up front, set up tracking and review performance regularly, adjusting the plan based on what the data shows.' }],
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
  console.log('\n7 Digital Marketing Strategy location pages seeded.')

  const serviceName = 'Digital Marketing Strategy'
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
