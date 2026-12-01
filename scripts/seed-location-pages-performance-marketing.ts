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
  searchAds: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  shopping: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0',
  social: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
  remarketing: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  landing: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  tracking: 'M22 12h-4l-3 9L9 3l-3 9H2',
  reporting: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Goals, Tracking & Account Audit', body: 'We define goals and KPIs, review your accounts and set up conversion tracking before spending.' },
  { title: 'Campaign Strategy & Structure', body: 'We plan campaigns by intent, product or audience, with budgets and targeting that fit your goals.' },
  { title: 'Creative, Landing Pages & Setup', body: 'We prepare ads, creatives and landing pages so the message matches from ad to enquiry.' },
  { title: 'Launch, Monitoring & Optimization', body: 'We launch, monitor performance and optimize keywords, audiences, bids and creatives regularly.' },
  { title: 'Reporting & Scaling', body: 'We report on spend, leads and revenue where tracking is available, and scale what works.' },
]
const sharedDiff = [
  'Performance goals set before spend.',
  'Conversion tracking set up before launch.',
  'Campaigns structured by intent and offer.',
  'Ongoing optimization on leads and cost.',
  'Landing page and CRO support.',
  'Transparent reporting on spend and outcomes.',
]
const sharedCards = [
  { title: 'Google Search Ads', description: 'Capture high-intent searches with structured search campaigns.', svgPath: SVG.searchAds, featured: true },
  { title: 'Google Shopping & Performance Max', description: 'Promote products across Google with feed-based campaigns.', svgPath: SVG.shopping, featured: false },
  { title: 'Meta & Social Ads', description: 'Reach targeted audiences on Meta and other social platforms.', svgPath: SVG.social, featured: false },
  { title: 'Remarketing & Retargeting', description: 'Reach visitors who have already shown interest.', svgPath: SVG.remarketing, featured: false },
  { title: 'Landing Pages & CRO', description: 'Improve the pages and forms that turn clicks into enquiries.', svgPath: SVG.landing, featured: false },
  { title: 'Conversion Tracking & Analytics', description: 'Set up tracking so you can see leads, sales and cost.', svgPath: SVG.tracking, featured: false },
  { title: 'Reporting & Budget Optimization', description: 'Report on results and move budget to what performs.', svgPath: SVG.reporting, featured: false },
]

const HERO = [
  'Want marketing measured by enquiries and sales, not just clicks? High Horse is a search and performance marketing agency serving businesses in {L}, running Google Ads, paid campaigns and conversion-focused programmes tied to real business goals.',
  'From campaign setup and tracking to optimization and reporting, we focus on leads, revenue and the return on your marketing spend.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} run paid campaigns with clear goals. We set up tracking first, structure campaigns around your offer and budget, and optimize based on the leads and sales you receive.`
const baseFaqs = (loc: string) => [
  { question: 'What is a performance marketing agency?', answer: 'A performance marketing agency runs campaigns, such as Google Ads and paid social, with a focus on measurable outcomes like leads, sales and return on spend.' },
  { question: `Why choose a performance marketing agency in ${loc}?`, answer: 'It helps you tie spend to results, with tracking, optimization and reporting that show what each campaign delivers.' },
  { question: `What performance marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers Google Search and Shopping ads, Performance Max, Meta and social ads, remarketing, landing pages and CRO, conversion tracking and reporting.' },
  { question: 'Can you guarantee a certain number of leads or sales?', answer: 'No. Results depend on your offer, market, budget and competition. We set up tracking, optimize based on data and report transparently.' },
  { question: 'How long does it take to see results from paid campaigns?', answer: 'Paid campaigns can start producing data within days, but optimization usually takes weeks to settle. Timelines depend on budget and competition.' },
  { question: `How much do performance marketing services cost in ${loc}?`, answer: 'Costs include your ad spend and a management fee that depends on the scope. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Performance Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Performance Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Performance Marketing',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Google Ads & Paid Media Management', 'Conversion Tracking & Optimization', 'Reporting Tied to Leads & Revenue'],
    heroCtaText: 'Get a Free Ads Audit',
    heroPhoneCtaText: 'Talk to Our Performance Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Performance Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Performance Process',
    processHeading: 'Our Proven Performance Marketing Process',
    processSubtext: 'Performance marketing works when goals and tracking come first. Our process connects campaign setup to measurable outcomes.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Clicks – Performance Marketing Focused on Real Results',
    choiceSubtext: 'At High Horse, we believe paid marketing should be judged by outcomes. We track what matters, optimize on data and report honestly.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Performance marketing campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Paid media and conversion optimization in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Paid Media Solutions Built Around Measurable Results',
    servicesSubtext: 'Every business needs a different paid mix. Our performance marketing solutions cover the platforms, tracking and optimization behind your results.',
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
  location: 'Rajouri Garden, Delhi', slug: 'performance-marketing-agency-rajouri-garden-delhi',
  metaTitle: 'Performance Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Turn ad spend into enquiries with a performance marketing agency in Rajouri Garden. Google Ads and tracking with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Rajouri Garden to Turn Ad Spend into Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden businesses that run ads need to know which clicks lead to calls and visits. Performance marketing connects ad spend to those outcomes through tracking and optimization.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'How much should I spend on ads in Rajouri Garden to start?', answer: 'It depends on your category, competition and goals. We review your market and suggest a starting budget and a plan for scaling it based on results.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'performance-marketing-agency-delhi',
  metaTitle: 'Performance Marketing Agency in Delhi | High Horse',
  metaDescription: 'Get more from ad budgets with a performance marketing agency in Delhi. Google Ads and paid media with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Delhi to Get More from Competitive Ad Budgets',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Ad costs in Delhi can rise quickly in competitive categories. Performance marketing focuses on the keywords, audiences and pages that produce results, not just traffic.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Which ad platforms do you run?', answer: 'We run Google Ads (Search, Shopping, Performance Max, Display, YouTube) and Meta ads, and recommend the mix based on your goals and audience.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'performance-marketing-agency-greater-noida',
  metaTitle: 'Performance Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Launch lead-generating campaigns with a performance marketing agency in Greater Noida. Setup, tracking and optimization with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Greater Noida to Launch Campaigns That Generate Leads',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Admissions, real estate and new business campaigns in Greater Noida often depend on quick lead flow. Performance marketing helps launch campaigns, measure results and adjust quickly.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'How quickly can campaigns go live?', answer: 'After goals, tracking and creative are ready, campaigns can often launch within a couple of weeks. The timeline depends on approvals and landing pages.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'performance-marketing-agency-ghaziabad',
  metaTitle: 'Performance Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Make ad spend count with a performance marketing agency in Ghaziabad. Tracking and optimization with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Ghaziabad to Make Every Rupee of Ad Spend Count',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses with limited budgets need every rupee to count. Performance marketing uses tracking and optimization to reduce waste and focus on what generates enquiries.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How do you reduce wasted ad spend?', answer: 'We use negative keywords, audience refinement, tracking, landing page improvements and regular optimization to focus the budget on what produces enquiries.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'performance-marketing-agency-faridabad',
  metaTitle: 'Performance Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Reach qualified buyers with a performance marketing agency in Faridabad. Search ads and landing pages with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Faridabad to Reach Qualified Buyers Searching Online',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and exporters in Faridabad can use Google Ads to reach buyers searching for products and suppliers. Performance marketing aims those campaigns at qualified enquiries.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can performance marketing generate qualified B2B enquiries?', answer: 'Yes. We target high-intent searches, build focused landing pages and set up tracking so you can see which campaigns bring qualified enquiries.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'performance-marketing-agency-gurugram',
  metaTitle: 'Performance Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Improve return on ad spend with a performance marketing agency in Gurugram. Tracking and optimization with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Gurugram to Improve Return on Ad Spend',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Competition for clicks in Gurugram is high across many categories. Performance marketing focuses on conversion tracking, landing pages and optimization to improve return on spend.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do you measure return on ad spend?', answer: 'We track conversions such as calls, forms and sales, and report on cost per lead and return on ad spend where revenue data is available.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'performance-marketing-agency-noida',
  metaTitle: 'Performance Marketing Agency in Noida | High Horse',
  metaDescription: 'Scale with measurable campaigns: performance marketing agency in Noida. Shopping, search and remarketing with High Horse.',
  heroHeadline: 'Performance Marketing Agency in Noida to Scale Growth with Measurable Campaigns',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Performance Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Ecommerce and technology brands in Noida scale with paid channels. Performance marketing links campaigns to revenue and customer acquisition goals.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different buyers and costs per lead, so we plan campaigns around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Performance Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you manage ads for ecommerce stores?', answer: 'Yes. We run Google Shopping, Performance Max, search and remarketing campaigns for online stores, connected to product feeds and conversion tracking.' }],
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
  console.log('\n7 Performance Marketing Agency location pages seeded.')

  const serviceName = 'Performance Marketing Agency'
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
