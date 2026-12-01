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
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  email: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  landing: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  crm: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  report: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Buyer & Offer Discovery', body: 'We learn who buys, who influences the decision, what you offer and how deals are won today.' },
  { title: 'Search & Competitor Research', body: 'We research what buyers search for and how competitors present themselves.' },
  { title: 'Channel & Content Plan', body: 'We plan search, content, paid campaigns and email around each stage of the buyer journey.' },
  { title: 'Campaigns, Pages & Lead Capture', body: 'We launch campaigns and build landing pages, case-study and enquiry pages that capture and qualify leads.' },
  { title: 'Follow-Up, Reporting & Optimization', body: 'We set up CRM follow-up, report on enquiry quality and refine the plan with your sales team.' },
]
const sharedDiff = [
  'Buyer journey and decision-maker mapping.',
  'Search and content for research-stage buyers.',
  'Paid campaigns focused on qualified enquiries.',
  'Landing pages and case studies that build trust.',
  'CRM follow-up support.',
  'Transparent reporting on enquiry quality.',
]
const sharedCards = [
  { title: 'B2B SEO & Content Marketing', description: 'Build visibility for the searches business buyers use.', svgPath: SVG.seo, featured: true },
  { title: 'Google Ads for B2B Lead Generation', description: 'Capture high-intent searches for products, services and suppliers.', svgPath: SVG.ads, featured: false },
  { title: 'LinkedIn & Social Media Marketing', description: 'Build presence and reach decision-makers on professional platforms.', svgPath: SVG.linkedin, featured: false },
  { title: 'Email Marketing & Nurturing', description: 'Keep prospects engaged through longer sales cycles.', svgPath: SVG.email, featured: false },
  { title: 'Landing Pages & Case Studies', description: 'Build pages that explain your offer and prove your credibility.', svgPath: SVG.landing, featured: false },
  { title: 'CRM & Marketing Automation', description: 'Organise leads and automate follow-up with your sales process.', svgPath: SVG.crm, featured: false },
  { title: 'Reporting & Lead Quality Review', description: 'Report on enquiries, sources and lead quality with your sales team.', svgPath: SVG.report, featured: false },
]

const HERO = [
  'Selling to other businesses takes longer and involves more decision-makers. High Horse is a B2B marketing agency in {L} that helps companies build visibility, trust and a steady flow of qualified business enquiries.',
  'From search visibility and content to paid campaigns and lead follow-up, we plan marketing around how your buyers research and decide.',
]
const WHY2 = (loc: string) => `At High Horse, we help B2B companies in ${loc} reach the right buyers. We map how your customers research, who is involved in the decision, and build visibility and content for each stage, with tracking that shows which efforts lead to enquiries.`
const baseFaqs = (loc: string) => [
  { question: 'What is a B2B marketing agency?', answer: 'A B2B marketing agency plans and runs marketing for companies that sell to other businesses, including search, content, paid campaigns and lead follow-up.' },
  { question: `Why hire a B2B marketing agency in ${loc}?`, answer: 'B2B marketing needs a different approach from consumer marketing. An agency with B2B experience helps you reach decision-makers and qualify enquiries.' },
  { question: `What B2B marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers B2B SEO and content, Google Ads, social and LinkedIn marketing, email nurturing, landing pages and case studies, CRM automation and reporting.' },
  { question: 'Can you guarantee a number of enquiries?', answer: 'No. Results depend on your offer, market, budget and competition. We set up tracking, optimize on data and report honestly.' },
  { question: 'How long does B2B marketing take to show results?', answer: 'Paid campaigns can produce early enquiries. SEO and content usually take several months, and sales cycles add further time.' },
  { question: `How much do B2B marketing services cost in ${loc}?`, answer: 'Pricing depends on channels, scope and ad spend. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'B2B Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `B2B Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'B2B Marketing Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Search, Content & Paid Campaigns for B2B', 'Landing Pages & Lead Capture', 'CRM Follow-Up & Reporting'],
    heroCtaText: 'Get a Free B2B Marketing Consultation',
    heroPhoneCtaText: 'Talk to Our B2B Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why B2B Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our B2B Marketing Process',
    processHeading: 'Our Proven B2B Marketing Process',
    processSubtext: 'B2B buying takes time and several people. Our process maps the buyer journey and builds marketing for each stage.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Visibility – B2B Marketing Built Around How Buyers Decide',
    choiceSubtext: 'At High Horse, we believe B2B marketing should support the sales process. We work with your sales view of lead quality and report on enquiries, not vanity metrics.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `B2B marketing campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `B2B marketing performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Solutions to Reach Business Buyers and Generate Qualified Enquiries',
    servicesSubtext: 'Every B2B company sells differently. Our solutions cover the channels, content and follow-up that move buyers towards an enquiry.',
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
  location: 'Rajouri Garden, Delhi', slug: 'b2b-marketing-agency-rajouri-garden-delhi',
  metaTitle: 'B2B Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Add searchable visibility to referrals with a B2B marketing agency in Rajouri Garden. Search, content and ads with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Rajouri Garden to Add Searchable Visibility to Referrals',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['B2B suppliers and service firms in Rajouri Garden often rely on referrals and local relationships. B2B marketing adds searchable visibility so new buyers can find and evaluate you.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Rajouri Garden. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Can B2B marketing work for a small supplier in Rajouri Garden?', answer: 'Yes. Even a small supplier can build visibility for the searches buyers use and use landing pages and local SEO to capture enquiries.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'b2b-marketing-agency-delhi',
  metaTitle: 'B2B Marketing Agency in Delhi | High Horse',
  metaDescription: 'Land on the shortlist with a B2B marketing agency in Delhi. Search, content and proof with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Delhi to Land on the Vendor Shortlist',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi has a large base of business buyers who compare several vendors online. B2B marketing builds the visibility and proof that put you on their shortlist.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Delhi. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'How is B2B marketing different from consumer marketing?', answer: 'B2B has longer sales cycles, several decision-makers and more research. Marketing focuses on trust, detailed content, qualified enquiries and follow-up.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'b2b-marketing-agency-greater-noida',
  metaTitle: 'B2B Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Reach new business buyers with a B2B marketing agency in Greater Noida. SEO, ads and landing pages with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Greater Noida to Be Found by New Business Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Industrial and commercial growth in Greater Noida brings new business buyers searching for suppliers and service partners. B2B marketing helps newer firms be found early.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Greater Noida. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Do you run LinkedIn campaigns?', answer: 'We can plan LinkedIn and other social activity where it fits your buyers, alongside search, content and email.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'b2b-marketing-agency-ghaziabad',
  metaTitle: 'B2B Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Capture supplier enquiries with a B2B marketing agency in Ghaziabad. Product pages and search ads with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Ghaziabad to Capture Product and Supplier Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad has many manufacturers, traders and service firms selling to other businesses. B2B marketing helps them show capabilities and capture product and supplier enquiries.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Ghaziabad. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How do you measure B2B marketing results?', answer: 'We track enquiries by source, lead quality and, with your sales feedback, how many become qualified opportunities where data is available.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'b2b-marketing-agency-faridabad',
  metaTitle: 'B2B Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Reach industrial buyers with a B2B marketing agency in Faridabad. Search, ads and landing pages with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Faridabad to Reach Industrial Buyers Searching Online',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ["Faridabad's industrial base means many buyers search for specific products, specifications and suppliers. B2B marketing builds pages and campaigns around those searches.", WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Faridabad. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you generate enquiries for a manufacturer in Faridabad?', answer: 'Yes. We target product and supplier searches, build product pages and landing pages and run search campaigns aimed at quote requests.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'b2b-marketing-agency-gurugram',
  metaTitle: 'B2B Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Earn trust over longer cycles with a B2B marketing agency in Gurugram. Search, content and follow-up with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Gurugram to Earn Trust Across Longer Buying Cycles',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ["Gurugram's corporate market has multiple decision-makers who research providers carefully. B2B marketing combines search, content and targeted outreach to earn trust over longer cycles.", WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Gurugram. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How long do B2B sales cycles affect results?', answer: 'Long cycles mean marketing results appear over months. We track earlier signals such as qualified enquiries as well as final sales.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'b2b-marketing-agency-noida',
  metaTitle: 'B2B Marketing Agency in Noida | High Horse',
  metaDescription: 'Match how buyers evaluate with a B2B marketing agency in Noida. Content, ads and CRM with High Horse.',
  heroHeadline: 'B2B Marketing Agency in Noida to Match How Business Buyers Evaluate',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right B2B Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ["Noida's technology and manufacturing firms sell to business buyers with detailed requirements. B2B marketing builds the content and campaigns that match how they evaluate.", WHY2('Noida')],
  industriesParagraphs: ['High Horse works with business-to-business companies across industries in Noida. Each has different buyers and sales cycles, so we plan around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About B2B Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you work with our sales team?', answer: 'Yes. We review lead quality with your sales team and adjust targeting and messaging accordingly.' }],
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
  console.log('\n7 B2B Marketing Agency location pages seeded.')

  const serviceName = 'B2B Marketing Agency'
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
