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
  audit: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  roadmap: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  channel: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  vendor: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  training: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  kpi: 'M18 20V10 M12 20V4 M6 20v-6',
  advisory: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Discovery Call & Goals', body: 'We learn your business, goals, budget and current marketing, and define what you need advice on.' },
  { title: 'Marketing & Performance Audit', body: 'We review your website, search, ads, social and reporting to see what works.' },
  { title: 'Opportunity & Gap Analysis', body: 'We compare you with competitors and identify priorities, quick wins and risks.' },
  { title: 'Roadmap, Budget & KPIs', body: 'We deliver a prioritised plan with channel advice, budget guidance and KPIs.' },
  { title: 'Ongoing Guidance & Review', body: 'We offer regular reviews and support for your team or vendors as the plan runs.' },
]
const sharedDiff = [
  'Advice based on your data and goals.',
  'Practical, prioritised roadmaps.',
  'Hands-on experience across search and paid media.',
  'Independent review of agencies and vendors.',
  'Support for in-house teams.',
  'Clear KPIs and reporting guidance.',
]
const sharedCards = [
  { title: 'Marketing Audit', description: 'Review your current channels, website and tracking to find priorities.', svgPath: SVG.audit, featured: true },
  { title: 'Growth Roadmap & Strategy', description: 'Prioritise channels and actions into a practical plan.', svgPath: SVG.roadmap, featured: false },
  { title: 'Channel & Budget Advice', description: 'Decide where to invest and how to split budget across channels.', svgPath: SVG.channel, featured: false },
  { title: 'Agency & Vendor Review', description: 'Assess current agencies or vendors against your goals and results.', svgPath: SVG.vendor, featured: false },
  { title: 'Team Guidance & Training', description: 'Guide your in-house team on tools, process and priorities.', svgPath: SVG.training, featured: false },
  { title: 'KPI & Reporting Framework', description: 'Define what to measure and how to report it clearly.', svgPath: SVG.kpi, featured: false },
  { title: 'Ongoing Advisory Support', description: 'Regular reviews and advice as your marketing evolves.', svgPath: SVG.advisory, featured: false },
]

const HERO = [
  'Not sure which marketing efforts deserve your budget? High Horse is a marketing consulting agency in {L} that gives businesses senior, practical advice on strategy, channels, budgets and measurement.',
  'From marketing audits and growth roadmaps to team guidance and vendor reviews, we help you decide what to do and in what order, whether you execute in-house or with us.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} make better marketing decisions. We review what you do today, find what is working and what is not, and set a clear plan for channels, budget and measurement.`
const baseFaqs = (loc: string) => [
  { question: 'What is a marketing consulting agency?', answer: 'A marketing consulting agency gives businesses strategic advice on marketing, such as audits, roadmaps, channel and budget decisions and performance review.' },
  { question: `Why hire a marketing consultant in ${loc}?`, answer: 'A consultant gives an independent view, helps you prioritise and avoids spending on channels that do not suit your goals.' },
  { question: `What marketing consulting services does High Horse provide in ${loc}?`, answer: 'High Horse offers marketing audits, growth roadmaps, channel and budget advice, agency reviews, team guidance, KPI frameworks and ongoing advisory support.' },
  { question: 'Can you guarantee results from your advice?', answer: 'No. Advice improves decisions, but results depend on execution, budget and market conditions.' },
  { question: 'Do you work with in-house teams and other agencies?', answer: 'Yes. We can work alongside your team and vendors to align priorities and reporting.' },
  { question: `How much do marketing consulting services cost in ${loc}?`, answer: 'Pricing depends on scope and duration. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Marketing Consulting Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Marketing Consulting Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Marketing Consulting',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Marketing Audits & Growth Roadmaps', 'Channel, Budget & KPI Advice', 'Guidance for In-House Teams & Vendors'],
    heroCtaText: 'Get a Free Consulting Call',
    heroPhoneCtaText: 'Talk to Our Strategy Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Marketing Consulting',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Consulting Process',
    processHeading: 'Our Proven Marketing Consulting Process',
    processSubtext: 'Good advice starts with understanding the business. Our process moves from review to roadmap to ongoing guidance.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Opinions – Consulting Tied to Your Numbers',
    choiceSubtext: 'At High Horse, we believe advice should be practical and measurable. We base recommendations on your data and goals, and show what to do first.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Marketing consulting results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Marketing strategy project in ${L} – High Horse` },
    ],
    servicesHeading: 'Practical Advice to Plan, Prioritise and Measure Your Marketing',
    servicesSubtext: 'Every business needs different guidance. Our consulting services cover the audits, plans and reviews that help you spend wisely.',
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
  location: 'Rajouri Garden, Delhi', slug: 'marketing-consulting-agency-rajouri-garden-delhi',
  metaTitle: 'Marketing Consulting Agency in Rajouri Garden | High Horse',
  metaDescription: 'Spend time and budget wisely with a marketing consulting agency in Rajouri Garden. Audits, roadmaps and KPIs with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Rajouri Garden to Spend Limited Time and Budget Wisely',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden business owners often manage marketing themselves between other tasks. Consulting gives a clear plan so limited time and budget go to the right activities.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse advises businesses across industries in Rajouri Garden. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Is marketing consulting useful for a small business in Rajouri Garden?', answer: 'Yes. Advice on priorities and budget can save a small business time and money. We scale the engagement to your needs.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'marketing-consulting-agency-delhi',
  metaTitle: 'Marketing Consulting Agency in Delhi | High Horse',
  metaDescription: 'Cut through the noise with a marketing consulting agency in Delhi. Audits and roadmaps with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Delhi to Cut Through the Noise',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi businesses face many marketing options and vendors. A consultant helps cut through the noise and decide what fits your goals.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse advises businesses across industries in Delhi. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'How is consulting different from hiring an agency to run campaigns?', answer: 'Consulting focuses on advice, planning and review. An agency also executes. We can do either or both, depending on what you need.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'marketing-consulting-agency-greater-noida',
  metaTitle: 'Marketing Consulting Agency in Greater Noida | High Horse',
  metaDescription: 'Sequence your growth with a marketing consulting agency in Greater Noida. Roadmaps and KPIs with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Greater Noida to Sequence Marketing as You Scale',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Businesses in Greater Noida are growing quickly and need to decide which channels to build first. Consulting helps sequence marketing as the business scales.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse advises businesses across industries in Greater Noida. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you review my current agency\'s work?', answer: 'Yes. We can review reports, campaigns and results against your goals and give an independent opinion.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'marketing-consulting-agency-ghaziabad',
  metaTitle: 'Marketing Consulting Agency in Ghaziabad | High Horse',
  metaDescription: 'Join your efforts into one plan: marketing consulting agency in Ghaziabad. Audits and roadmaps with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Ghaziabad to Join Scattered Efforts into One Plan',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses often work with several freelancers without a single plan. Consulting reviews what each brings and joins them into one strategy.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse advises businesses across industries in Ghaziabad. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can you guide my in-house team?', answer: 'Yes. We can guide your team on strategy, tools and priorities, with regular reviews.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'marketing-consulting-agency-faridabad',
  metaTitle: 'Marketing Consulting Agency in Faridabad | High Horse',
  metaDescription: 'Plan a practical path online: marketing consulting agency in Faridabad. Audits and roadmaps with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Faridabad to Plan a Practical Path Online',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Faridabad manufacturers and traders may be unsure how to market online beyond a basic website. Consulting sets a practical path to better visibility and enquiries.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse advises businesses across industries in Faridabad. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'What will I receive from a consulting engagement?', answer: 'Typically an audit, a prioritised roadmap, channel and budget advice and a KPI plan. Deliverables are agreed at the start.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'marketing-consulting-agency-gurugram',
  metaTitle: 'Marketing Consulting Agency in Gurugram | High Horse',
  metaDescription: 'Align teams and agencies: marketing consulting agency in Gurugram. Reviews and roadmaps with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Gurugram to Align Teams and Agencies',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram companies often have in-house teams plus agencies. Consulting helps align them to shared goals and clear measurement.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse advises businesses across industries in Gurugram. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How long does consulting take?', answer: 'A review and roadmap can take a few weeks. Ongoing advisory support is usually monthly. We agree timelines up front.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'marketing-consulting-agency-noida',
  metaTitle: 'Marketing Consulting Agency in Noida | High Horse',
  metaDescription: 'Focus on what matters: marketing consulting agency in Noida. Roadmaps and KPIs with High Horse.',
  heroHeadline: 'Marketing Consulting Agency in Noida to Focus Your Tests on What Matters',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Marketing Consulting Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida startups and brands test many ideas quickly. Consulting helps decide which tests matter and how to measure them.', WHY2('Noida')],
  industriesParagraphs: ['High Horse advises businesses across industries in Noida. Each industry has different customers and constraints, so our advice is tailored to yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Marketing Consulting Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can consulting turn into execution later?', answer: 'Yes. If you want us to carry out the plan, High Horse can run SEO, ads, content and web work.' }],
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
  console.log('\n7 Marketing Consulting Agency location pages seeded.')

  const serviceName = 'Marketing Consulting Agency'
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
