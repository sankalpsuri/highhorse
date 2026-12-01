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

const WHY_IMAGE_REF = 'image-28780989e7696375c39e69aa66fc1b1464475248-1024x768-avif'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  seo: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  local: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  technical: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
  ads: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  content: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  aeo: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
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
  { title: 'Search Audit & Goal Setting', body: 'We review your rankings, ads, website and competitors, and agree goals and KPIs.' },
  { title: 'Keyword & Intent Research', body: 'We research the searches your customers use and group them by intent and priority.' },
  { title: 'SEO & Paid Search Plan', body: 'We plan which keywords to target through SEO, which through ads and how they work together.' },
  { title: 'Execution: Content, Technical & Campaigns', body: 'We improve pages, content and technical SEO, and run Google Ads campaigns.' },
  { title: 'Tracking, Reporting & Refinement', body: 'We track rankings, traffic and enquiries, report regularly and refine the plan.' },
]
const sharedDiff = [
  'Organic and paid search planned together.',
  'Keyword research based on intent.',
  'Technical, content and local SEO covered.',
  'Google Ads managed for enquiries.',
  'Tracking set up for calls and forms.',
  'Transparent reporting on visibility and enquiries.',
]
const sharedCards = [
  { title: 'SEO Services', description: 'Improve rankings and organic traffic with on-page, content and link work.', svgPath: SVG.seo, featured: true },
  { title: 'Local SEO & Google Business Profile', description: 'Build visibility in local searches and maps.', svgPath: SVG.local, featured: false },
  { title: 'Technical SEO', description: 'Fix crawling, speed and structure issues that limit visibility.', svgPath: SVG.technical, featured: false },
  { title: 'Google Ads & Search Ads', description: 'Capture high-intent searches with paid campaigns.', svgPath: SVG.ads, featured: false },
  { title: 'Content & Keyword Strategy', description: 'Plan content around the questions and searches your customers use.', svgPath: SVG.content, featured: false },
  { title: 'AEO & GEO Optimization', description: 'Prepare your content to appear in AI answers and generative search.', svgPath: SVG.aeo, featured: false },
  { title: 'Analytics & Search Reporting', description: 'Track rankings, traffic and enquiries, and report clearly.', svgPath: SVG.analytics, featured: false },
]

const HERO = [
  'Want to show up when customers search for what you offer? High Horse is a search marketing agency in {L} that combines SEO, Google Ads and search-focused content to help businesses get found and generate enquiries.',
  'From keyword research and technical SEO to paid search and reporting, we plan organic and paid search together around your goals.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} get found in search. We review how customers search, how you appear today and where competitors are ahead, then plan organic and paid search to capture that demand.`
const baseFaqs = (loc: string) => [
  { question: 'What is a search marketing agency?', answer: 'A search marketing agency plans and runs SEO and paid search campaigns, such as Google Ads, to help businesses get found when customers search.' },
  { question: `Why hire a search marketing agency in ${loc}?`, answer: 'An agency combines SEO, ads, content and technical skills and can plan organic and paid search together.' },
  { question: `What search marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers SEO, local SEO, technical SEO, Google Ads, content and keyword strategy, AEO and GEO optimization, and reporting.' },
  { question: 'Can you guarantee first-page rankings?', answer: 'No. Search engines control rankings and no agency can guarantee positions. We focus on proven practices, tracking and honest reporting.' },
  { question: 'How is search marketing priced?', answer: 'Pricing depends on scope, competition and ad spend. Contact High Horse for a customized proposal.' },
  { question: 'Can I start with SEO or ads only?', answer: 'Yes. Many clients start with one and add the other as results and priorities develop.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Search Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Search Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Search Marketing Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['SEO & Google Ads Together', 'Keyword, Content & Technical Work', 'Reporting on Visibility & Enquiries'],
    heroCtaText: 'Get a Free Search Audit',
    heroPhoneCtaText: 'Talk to Our Search Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Search Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Search Marketing Process',
    processHeading: 'Our Proven Search Marketing Process',
    processSubtext: 'Search marketing works best when organic and paid are planned together. Our process moves from research to execution to review.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Rankings – Search Marketing Focused on Real Enquiries',
    choiceSubtext: 'At High Horse, we believe search marketing should lead to enquiries, not just traffic. We focus on intent, tracking and honest reporting.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Search marketing campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Search marketing performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Search Solutions to Help Customers Find You',
    servicesSubtext: 'Every business is found differently. Our search marketing solutions cover the organic and paid channels that bring qualified visitors.',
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
  location: 'Rajouri Garden, Delhi', slug: 'search-marketing-agency-rajouri-garden-delhi',
  metaTitle: 'Search Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Get found in local search with a search marketing agency in Rajouri Garden. SEO and Google Ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Rajouri Garden to Get Found in Local Search',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden customers often search for nearby shops, clinics and services. Search marketing helps your business appear in local results, maps and ads when they do.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'What is the difference between SEO and search marketing?', answer: 'SEO is the organic part. Search marketing also includes paid search such as Google Ads, and plans both together around your goals.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'search-marketing-agency-delhi',
  metaTitle: 'Search Marketing Agency in Delhi | High Horse',
  metaDescription: 'Win the right searches with a search marketing agency in Delhi. SEO and Google Ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Delhi to Win More of the Right Searches',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi searches span local, citywide and national intent. Search marketing sorts keywords by intent and decides which are better won through SEO and which through ads.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Do I need both SEO and Google Ads in Delhi?', answer: 'Often yes. Ads can bring faster enquiries while SEO builds longer-term visibility. We recommend a mix based on your market, budget and timeline.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'search-marketing-agency-greater-noida',
  metaTitle: 'Search Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Build search visibility early with a search marketing agency in Greater Noida. SEO and ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Greater Noida to Build Search Visibility Early',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['As Greater Noida grows, more residents and businesses search online for services. Search marketing helps newer businesses build visibility early.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'How long does search marketing take to show results?', answer: 'Paid search can start producing data within weeks. SEO usually takes several months. Timelines depend on competition and your starting point.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'search-marketing-agency-ghaziabad',
  metaTitle: 'Search Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Focus search spend with a search marketing agency in Ghaziabad. Local SEO and ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Ghaziabad to Focus Search Spend on Likely Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses compete for local searches with limited budgets. Search marketing combines local SEO and targeted ads to focus spend on likely enquiries.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can you help a local business appear on Google Maps?', answer: 'Yes. We optimize your Google Business Profile, local pages and citations to improve local visibility.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'search-marketing-agency-faridabad',
  metaTitle: 'Search Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Capture B2B product searches with a search marketing agency in Faridabad. SEO and search ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Faridabad to Capture B2B Product Searches',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Buyers searching for manufacturers and suppliers in Faridabad use specific product terms. Search marketing builds pages and ads around those terms to capture B2B enquiries.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you handle B2B and manufacturing search marketing?', answer: 'Yes. We research buyer search terms, build product and category pages and run targeted ads for B2B enquiries.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'search-marketing-agency-gurugram',
  metaTitle: 'Search Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Join the buyer shortlist with a search marketing agency in Gurugram. SEO, content and ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Gurugram to Be on the Buyer Shortlist',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram professionals and companies research providers on search before they enquire. Search marketing builds the authority and visibility to be on that shortlist.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Do you include AI search such as AI answers?', answer: 'We can include AEO and GEO work that structures your content so it is more likely to be used in AI-generated answers. No tool can guarantee inclusion.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'search-marketing-agency-noida',
  metaTitle: 'Search Marketing Agency in Noida | High Horse',
  metaDescription: 'Scale search presence with a search marketing agency in Noida. SEO, content and ads with High Horse.',
  heroHeadline: 'Search Marketing Agency in Noida to Scale Search Presence with Growth',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Search Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Fast-growing Noida businesses need search presence that scales with their products. Search marketing connects SEO, content and ads to keep up with demand.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry searches differently, so we plan search marketing around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Search Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'How do you report on search marketing?', answer: 'We report on rankings, traffic, calls, forms and ad performance where tracking is available, with clear next steps.' }],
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
  console.log('\n7 Search Marketing Agency location pages seeded.')

  const serviceName = 'Search Marketing Agency'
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
}

main().catch((err) => { console.error(err); process.exit(1) })
