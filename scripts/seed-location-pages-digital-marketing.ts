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
  local: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  content: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  social: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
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
  { title: 'Goals & Digital Audit', body: 'We agree goals and review your website, search presence, ads and tracking.' },
  { title: 'Strategy & Channel Plan', body: 'We choose channels and priorities based on your market, budget and goals.' },
  { title: 'Setup & Launch', body: 'We set up tracking, pages and campaigns, and launch the first priorities.' },
  { title: 'Ongoing Management', body: 'We manage SEO, ads, content and social, and keep improving based on data.' },
  { title: 'Reporting & Review', body: 'We report regularly on traffic, enquiries and cost, and agree next steps with you.' },
]
const sharedDiff = [
  'Search and performance focus.',
  'Strategy and audit before execution.',
  'SEO and paid search managed together.',
  'Tracking for calls and forms.',
  'Content, social and web support.',
  'Transparent, plain-language reporting.',
]
const sharedCards = [
  { title: 'SEO Services', description: 'Improve organic visibility with technical, on-page and content work.', svgPath: SVG.seo, featured: true },
  { title: 'Google Ads Management', description: 'Run search, shopping and display campaigns focused on enquiries.', svgPath: SVG.ads, featured: false },
  { title: 'Local SEO & Google Business Profile', description: 'Build visibility in local searches and maps.', svgPath: SVG.local, featured: false },
  { title: 'Content Marketing', description: 'Create content that answers customer questions and supports search.', svgPath: SVG.content, featured: false },
  { title: 'Social Media Marketing', description: 'Plan content and campaigns on the platforms your customers use.', svgPath: SVG.social, featured: false },
  { title: 'Website Design & Development', description: 'Build and improve websites designed to convert.', svgPath: SVG.website, featured: false },
  { title: 'Analytics & Reporting', description: 'Track performance and report on what drives enquiries.', svgPath: SVG.analytics, featured: false },
]

const HERO = [
  'Looking for a digital marketing agency in {L} that focuses on search and performance? High Horse helps businesses grow with SEO, Google Ads, content, social media and websites that bring enquiries.',
  'We plan around your goals, run the channels that fit, and report on traffic, enquiries and results in plain language.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} grow online with a search and performance-led approach. We audit your presence, choose the channels with the best chance of bringing enquiries and report on what they deliver.`
const baseFaqs = (loc: string) => [
  { question: 'What is a digital marketing agency?', answer: 'A digital marketing agency plans and runs online marketing such as SEO, advertising, content, social media and website work, and reports on results.' },
  { question: `Why hire a digital marketing agency in ${loc}?`, answer: 'An agency brings multiple skills and a structured approach, so you do not need to manage each channel yourself.' },
  { question: `What digital marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers SEO, local SEO, Google Ads, content marketing, social media marketing, website design and development, and analytics and reporting.' },
  { question: 'Can you guarantee rankings or leads?', answer: 'No. Search engines and markets decide outcomes. We focus on proven practices, tracking and honest reporting.' },
  { question: 'Do I have to sign a long-term contract?', answer: 'Contract terms depend on the services and are agreed in advance. We explain scope and notice terms before you commit.' },
  { question: `How much do digital marketing services cost in ${loc}?`, answer: 'Pricing depends on services, scope and ad spend. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Digital Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Digital Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Digital Marketing',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['SEO, Google Ads & Content', 'Social Media & Website Support', 'Clear Reporting on Enquiries'],
    heroCtaText: 'Get a Free Digital Marketing Audit',
    heroPhoneCtaText: 'Talk to Our Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Digital Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Digital Marketing Process',
    processHeading: 'Our Proven Digital Marketing Process',
    processSubtext: 'Good digital marketing starts with goals and an audit. Our process moves from planning to execution to improvement.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Activity – Digital Marketing Built on Search and Performance',
    choiceSubtext: 'At High Horse, we believe digital marketing should be judged by enquiries. We start with search intent, track what matters and report honestly.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Digital marketing agency results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Digital marketing campaign in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Digital Marketing Solutions to Build Visibility and Enquiries',
    servicesSubtext: 'Every business needs a different mix. Our digital marketing services cover the channels that bring visibility, traffic and enquiries.',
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
  location: 'Rajouri Garden, Delhi', slug: 'digital-marketing-agency-rajouri-garden-delhi',
  metaTitle: 'Digital Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Turn local searches into calls with a digital marketing agency in Rajouri Garden. SEO, ads and content with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Rajouri Garden to Turn Local Searches into Calls',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden customers search online for local shops, clinics and services before visiting. Digital marketing helps your business appear in those searches and convert them into calls.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'What digital marketing services do you offer in Rajouri Garden?', answer: 'We offer SEO, local SEO, Google Ads, content, social media, website work and reporting, planned around your goals and budget.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'digital-marketing-agency-delhi',
  metaTitle: 'Digital Marketing Agency in Delhi | High Horse',
  metaDescription: 'Focus on enquiry keywords with a digital marketing agency in Delhi. SEO and Google Ads with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Delhi to Focus on the Keywords That Bring Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi\'s online market is crowded in almost every category. A search and performance-led agency focuses effort on the keywords and channels most likely to bring enquiries.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'How is a search and performance-focused agency different?', answer: 'We start with how customers search and measure success by enquiries, not just traffic or followers.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'digital-marketing-agency-greater-noida',
  metaTitle: 'Digital Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Build visibility from the start: digital marketing agency in Greater Noida. SEO, ads and web with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Greater Noida to Build Visibility from the Start',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['With rapid growth in Greater Noida, new businesses compete for early visibility. Digital marketing builds that visibility from the start.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'How long does digital marketing take to show results?', answer: 'Paid campaigns can show early signals within weeks, while SEO and content usually take several months. Timelines depend on your market.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'digital-marketing-agency-ghaziabad',
  metaTitle: 'Digital Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Make limited budgets count: digital marketing agency in Ghaziabad. SEO, ads and tracking with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Ghaziabad to Make Limited Budgets Count',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses need digital marketing that makes limited budgets count. A focus on tracking and enquiries helps guide spend.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Do I need a website before starting?', answer: 'A good website helps every channel. If yours needs work, we can improve it or build a new one alongside marketing.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'digital-marketing-agency-faridabad',
  metaTitle: 'Digital Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Reach buyers beyond the city: digital marketing agency in Faridabad. SEO, content and ads with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Faridabad to Reach Buyers Beyond the City',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Faridabad businesses often sell products and services to buyers beyond the city. Digital marketing extends reach through search, content and targeted ads.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you manage both SEO and Google Ads?', answer: 'Yes. We plan them together so organic and paid search support each other.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'digital-marketing-agency-gurugram',
  metaTitle: 'Digital Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Build credibility with a digital marketing agency in Gurugram. SEO, content and ads with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Gurugram to Build Credibility with Professional Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram businesses compete against national and global brands. Digital marketing builds visibility and credibility with professional audiences.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do I know it is working?', answer: 'We set up tracking for calls and forms and share regular reports on traffic, enquiries and campaign performance where data is available.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'digital-marketing-agency-noida',
  metaTitle: 'Digital Marketing Agency in Noida | High Horse',
  metaDescription: 'Adapt as you grow with a digital marketing agency in Noida. SEO, ads and content with High Horse.',
  heroHeadline: 'Digital Marketing Agency in Noida to Adapt as Your Brand Grows',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Digital Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida\'s fast-moving brands need digital marketing that adapts as products and priorities change.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry reaches customers differently, so we plan digital marketing around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Digital Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can I start with one service?', answer: 'Yes. Many clients start with SEO or Google Ads and add services as results develop.' }],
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
  console.log('\n7 Digital Marketing Agency location pages seeded.')

  const serviceName = 'Digital Marketing Agency'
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
