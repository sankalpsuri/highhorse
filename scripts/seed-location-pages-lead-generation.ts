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

const WHY_IMAGE_REF = 'image-2bef77d306b65f173498b7009549fb95e1512c33-2250x1680-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  ads: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  seo: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  social: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
  landing: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  tracking: 'M18 20V10 M12 20V4 M6 20v-6',
  crm: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  report: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Goals & Ideal Customer Definition', body: 'We define what a qualified lead means for your business and who your ideal customer is.' },
  { title: 'Audit & Channel Selection', body: 'We review your website, search presence and ads, then choose the channels most likely to bring qualified enquiries.' },
  { title: 'Campaigns, Landing Pages & Forms', body: 'We build campaigns and landing pages with clear offers and simple forms or call options.' },
  { title: 'Tracking & Lead Handling', body: 'We set up call, form and chat tracking and a clear way to follow up on every lead.' },
  { title: 'Optimization & Reporting', body: 'We review lead quality and cost regularly, improve campaigns and report on what is working.' },
]
const sharedDiff = [
  'Qualified leads defined before campaigns start.',
  'Search and paid channels planned together.',
  'Landing pages built for enquiries.',
  'Call, form and chat tracking set up.',
  'Lead quality reviewed, not just volume.',
  'Transparent reporting on cost and outcomes.',
]
const sharedCards = [
  { title: 'Google Ads Lead Campaigns', description: 'Capture high-intent searches with structured search campaigns.', svgPath: SVG.ads, featured: true },
  { title: 'SEO & Local SEO for Leads', description: 'Build organic and local visibility that brings steady enquiries.', svgPath: SVG.seo, featured: false },
  { title: 'Meta & Social Lead Ads', description: 'Reach targeted audiences with lead forms and ad campaigns.', svgPath: SVG.social, featured: false },
  { title: 'Landing Pages & CRO', description: 'Build and improve pages that turn visitors into enquiries.', svgPath: SVG.landing, featured: false },
  { title: 'Lead Tracking & Call Tracking', description: 'Track calls, forms and chats so you know the source of each lead.', svgPath: SVG.tracking, featured: false },
  { title: 'CRM & Follow-Up Automation', description: 'Organise leads and automate follow-up so enquiries are not missed.', svgPath: SVG.crm, featured: false },
  { title: 'Reporting & Lead Quality Review', description: 'Report on cost, volume and lead quality, and refine campaigns.', svgPath: SVG.report, featured: false },
]

const HERO = [
  'Need a steady flow of enquiries instead of occasional ones? High Horse is a lead generation agency in {L} that helps businesses attract, capture and follow up on qualified leads through search, ads and conversion-focused pages.',
  'From campaign planning and landing pages to tracking and lead follow-up, we build a system that connects your marketing to real enquiries.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} generate leads with a clear system. We identify where your best enquiries come from, build campaigns and pages around them, and track lead quality, not just lead numbers.`
const baseFaqs = (loc: string) => [
  { question: 'What is a lead generation agency?', answer: 'A lead generation agency plans and runs marketing, such as search, ads and landing pages, to bring in qualified enquiries for a business and track them.' },
  { question: `Why hire a lead generation agency in ${loc}?`, answer: 'An agency brings campaign, page and tracking skills together and helps you focus on enquiries that can become customers.' },
  { question: `What lead generation services does High Horse provide in ${loc}?`, answer: 'High Horse offers Google Ads and search campaigns, SEO, social lead ads, landing pages and CRO, call and form tracking, CRM follow-up and reporting.' },
  { question: 'Can you guarantee a number of leads?', answer: 'No. Results depend on your offer, market, budget and competition. We set up tracking, optimize on data and report transparently.' },
  { question: 'How long does it take to see leads?', answer: 'Paid campaigns can start producing enquiries within weeks, while SEO usually takes several months. Timelines depend on your market and starting point.' },
  { question: `How much do lead generation services cost in ${loc}?`, answer: 'Costs depend on channels, ad spend and scope. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Lead Generation Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Lead Generation Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Lead Generation Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Search & Paid Lead Campaigns', 'Landing Pages & Lead Capture', 'Tracking & Lead Quality Reporting'],
    heroCtaText: 'Get a Free Lead Generation Audit',
    heroPhoneCtaText: 'Talk to Our Growth Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Lead Generation',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Lead Generation Process',
    processHeading: 'Our Proven Lead Generation Process',
    processSubtext: 'Good lead generation connects the right audience, a clear offer and a simple path to enquire. Our process builds and improves each step.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Leads – Lead Generation Focused on Quality and Follow-Up',
    choiceSubtext: 'At High Horse, we believe a lead only matters if it can become a customer. We focus on qualified enquiries, clear tracking and honest reporting.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Lead generation campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Lead generation performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Solutions to Attract, Capture and Follow Up on Enquiries',
    servicesSubtext: 'Every business gets leads differently. Our lead generation solutions cover the channels, pages and tracking behind consistent enquiries.',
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
  location: 'Rajouri Garden, Delhi', slug: 'lead-generation-agency-rajouri-garden-delhi',
  metaTitle: 'Lead Generation Agency in Rajouri Garden | High Horse',
  metaDescription: 'Add a steady channel of enquiries with a lead generation agency in Rajouri Garden. Search, ads and landing pages with High Horse.',
  heroHeadline: 'Lead Generation Agency in Rajouri Garden to Add a Steady Channel of Local Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses rely on walk-ins and word of mouth. A lead generation system adds a steady channel of local enquiries through search, maps and focused ads.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'How do you generate leads for Rajouri Garden businesses?', answer: 'We combine local SEO, Google Ads and focused landing pages, with call and form tracking, so you can see which channel brings each enquiry.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'lead-generation-agency-delhi',
  metaTitle: 'Lead Generation Agency in Delhi | High Horse',
  metaDescription: 'Focus spend on qualified enquiries: lead generation agency in Delhi. Tracking and optimization with High Horse.',
  heroHeadline: 'Lead Generation Agency in Delhi to Focus Spend on Qualified Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi is a competitive market where leads cost more in popular categories. Lead generation focuses on the right keywords, audiences and pages so spend goes towards qualified enquiries.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Which channels work best for lead generation in Delhi?', answer: 'It depends on your offer and audience. Google Search ads and SEO usually capture high-intent demand, while social ads can build demand. We recommend a mix after an audit.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'lead-generation-agency-greater-noida',
  metaTitle: 'Lead Generation Agency in Greater Noida | High Horse',
  metaDescription: 'Launch lead campaigns with a lead generation agency in Greater Noida. Setup, tracking and optimization with High Horse.',
  heroHeadline: 'Lead Generation Agency in Greater Noida to Launch Campaigns That Bring Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Admissions, real estate and new businesses in Greater Noida often need enquiries quickly. A lead generation plan helps launch campaigns, track results and refine them fast.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you generate leads quickly for a new business in Greater Noida?', answer: 'Paid campaigns can start producing enquiries within weeks once tracking and pages are ready. SEO takes longer. We plan a mix that fits your timeline.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'lead-generation-agency-ghaziabad',
  metaTitle: 'Lead Generation Agency in Ghaziabad | High Horse',
  metaDescription: 'Make every enquiry count with a lead generation agency in Ghaziabad. Tracking and follow-up with High Horse.',
  heroHeadline: 'Lead Generation Agency in Ghaziabad to Make Every Enquiry Count',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses with limited budgets need every enquiry to count. Lead generation uses tracking and landing pages to cut wasted spend and improve lead quality.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How do you improve lead quality?', answer: 'We use negative keywords, audience refinement, qualifying questions on forms and regular lead reviews, so budget moves towards enquiries that fit your business.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'lead-generation-agency-faridabad',
  metaTitle: 'Lead Generation Agency in Faridabad | High Horse',
  metaDescription: 'Reach B2B buyers with a lead generation agency in Faridabad. Search ads and landing pages with High Horse.',
  heroHeadline: 'Lead Generation Agency in Faridabad to Reach Buyers Searching for Suppliers',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and traders in Faridabad often depend on B2B enquiries. Lead generation targets buyers searching for products and suppliers and captures their requests clearly.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you generate B2B leads for a manufacturer?', answer: 'Yes. We target buyer searches for products and suppliers, build focused landing pages and set up tracking so you can see which campaigns bring qualified B2B enquiries.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'lead-generation-agency-gurugram',
  metaTitle: 'Lead Generation Agency in Gurugram | High Horse',
  metaDescription: 'Earn enquiries from corporate buyers: lead generation agency in Gurugram. Search, ads and tracking with High Horse.',
  heroHeadline: 'Lead Generation Agency in Gurugram to Earn the Enquiry from Corporate Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['In Gurugram, corporate and service buyers compare many providers before enquiring. Lead generation combines search visibility, targeted ads and clear pages to earn that enquiry.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do you track where leads come from?', answer: 'We set up call tracking, form tracking and analytics, then report on leads by source and campaign where tracking is available.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'lead-generation-agency-noida',
  metaTitle: 'Lead Generation Agency in Noida | High Horse',
  metaDescription: 'Link campaigns to enquiries with a lead generation agency in Noida. Campaigns and tracking with High Horse.',
  heroHeadline: 'Lead Generation Agency in Noida to Link Campaigns to Customer Acquisition',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Lead Generation Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Technology and ecommerce brands in Noida scale with digital channels. Lead generation links campaigns to enquiries and customer acquisition goals.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different buyers and enquiry paths, so we plan lead generation around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Lead Generation Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you also help with lead follow-up?', answer: 'Yes. We can set up CRM and follow-up automation so enquiries are organised and responded to quickly.' }],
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
  console.log('\n7 Lead Generation Agency location pages seeded.')

  const serviceName = 'Lead Generation Agency'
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
