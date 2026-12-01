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

const WHY_IMAGE_REF = 'image-4756df4c39c905b4b66418ebbeee50ba247af13d-2091x1170-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  strategy: 'M9 19V6l12-3v13 M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z',
  setup: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  creative: 'M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z M2 2l7.586 7.586',
  targeting: 'M22 12h-4l-3 9L9 3l-3 9H2',
  landing: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  budget: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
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
  { title: 'Fit Check & Goal Setting', body: 'We review your audience, offer and goals to decide whether ChatGPT ads suit you and what success looks like.' },
  { title: 'Account & Tracking Setup', body: 'We set up your ads account, conversion tracking and landing pages before spending.' },
  { title: 'Campaign & Creative Planning', body: 'We plan campaigns around the topics and questions your customers ask, and write ads that match them.' },
  { title: 'Test Launch & Monitoring', body: 'We launch with a controlled test budget and monitor impressions, clicks and enquiries.' },
  { title: 'Optimization & Reporting', body: 'We refine targeting, creative and pages, report clearly and compare results with your other channels.' },
]
const sharedDiff = [
  'Honest fit check before you spend.',
  'Controlled test budgets and clear goals.',
  'Ads and landing pages matched to customer questions.',
  'Conversion tracking set up before launch.',
  'Comparison with Google Ads and other channels.',
  'Transparent reporting with no guaranteed results.',
]
const sharedCards = [
  { title: 'ChatGPT Ads Fit & Strategy Review', description: 'Decide whether the channel suits your audience, offer and budget.', svgPath: SVG.strategy, featured: true },
  { title: 'Ads Manager Setup & Account Structure', description: 'Set up your account, campaigns and budgets correctly from the start.', svgPath: SVG.setup, featured: false },
  { title: 'Ad Copy & Creative Development', description: 'Write ads that fit conversational, question-led discovery.', svgPath: SVG.creative, featured: false },
  { title: 'Audience & Topic Targeting Tests', description: 'Test the topics and audiences that suit your offer.', svgPath: SVG.targeting, featured: false },
  { title: 'Landing Pages & Conversion Tracking', description: 'Build pages and tracking that turn clicks into measurable enquiries.', svgPath: SVG.landing, featured: false },
  { title: 'Budget Management & Optimization', description: 'Manage test budgets and shift spend towards what performs.', svgPath: SVG.budget, featured: false },
  { title: 'Reporting & Channel Comparison', description: 'Compare ChatGPT ads with Google Ads and other channels.', svgPath: SVG.reporting, featured: false },
]

const HERO = [
  'ChatGPT Ads are now live in India, placing labelled sponsored results below answers for logged-in adults on the Free and Go plans. High Horse provides ChatGPT ads management in {L} to help businesses test this new channel with clear goals and tracking.',
  'From campaign planning and creative to Ads Manager setup, measurement and optimization, we help you try ChatGPT ads carefully and judge them on enquiries, not hype.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} approach ChatGPT ads with a plan. We decide whether the channel suits your audience, set a test budget, build ads and landing pages around the questions people ask, and measure the enquiries they bring.`
const baseFaqs = (loc: string) => [
  { question: 'What is ChatGPT ads management?', answer: 'It is planning, setting up, running and measuring advertising campaigns on ChatGPT, including creative, targeting, budgets and reporting.' },
  { question: `Why test ChatGPT ads in ${loc}?`, answer: 'Many customers use AI tools to research purchases. Testing the channel early can show whether it reaches your audience at a reasonable cost.' },
  { question: `What ChatGPT ads services does High Horse provide in ${loc}?`, answer: 'High Horse offers a channel fit review, Ads Manager setup, ad copy and creative, audience and topic tests, landing pages and tracking, budget management and reporting.' },
  { question: 'How long before I see results?', answer: 'Because the channel is new, we plan a test period with a capped budget before drawing conclusions. Timelines depend on budget and competition.' },
  { question: 'Do you also manage Google Ads?', answer: 'Yes. We manage Google Ads and other channels, so we can compare ChatGPT ads with your existing results.' },
  { question: `How much do ChatGPT ads management services cost in ${loc}?`, answer: 'Costs include your ad spend and a management fee that depends on scope. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'ChatGPT Ads',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `ChatGPT Ads Management in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'ChatGPT Ads',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Campaign Planning & Ads Manager Setup', 'Ad Copy, Creative & Targeting Tests', 'Measurement & Honest Reporting'],
    heroCtaText: 'Get a Free ChatGPT Ads Consultation',
    heroPhoneCtaText: 'Talk to Our Ads Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why ChatGPT Ads',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our ChatGPT Ads Process',
    processHeading: 'Our Proven ChatGPT Ads Process',
    processSubtext: 'ChatGPT advertising is new, so testing and measurement matter. Our process starts small, learns quickly and scales only what works.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than a New Channel – ChatGPT Ads Judged on Real Results',
    choiceSubtext: 'At High Horse, we believe a new ad channel should earn its budget. We test with limits, track enquiries and compare the results with Google Ads and other channels.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `ChatGPT ads management results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `ChatGPT ads campaign performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Solutions to Test and Run ChatGPT Ads',
    servicesSubtext: 'Every business needs a different approach to a new channel. Our ChatGPT ads solutions cover planning, setup, creative and measurement.',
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
  location: 'Rajouri Garden, Delhi', slug: 'chatgpt-ads-management-rajouri-garden-delhi',
  metaTitle: 'ChatGPT Ads Management in Rajouri Garden | High Horse',
  metaDescription: 'Test the new AI ads channel with ChatGPT ads management in Rajouri Garden. Setup, tracking and reporting with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Rajouri Garden to Test a New Channel with Clear Goals',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden businesses already compete on Google and social. ChatGPT ads offer a new way to reach customers researching purchases through AI, but the channel is early and should be tested carefully.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Are ChatGPT ads available in India?', answer: 'Yes. OpenAI has launched advertising in India with self-serve access through Ads Manager for eligible advertisers. Terms and availability can change.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'chatgpt-ads-management-delhi',
  metaTitle: 'ChatGPT Ads Management in Delhi | High Horse',
  metaDescription: 'Reach early adopters with ChatGPT ads management in Delhi. Setup, tracking and reporting with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Delhi to Reach Early Adopters in Delhi',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi has many early adopters of AI tools. ChatGPT ads give businesses a way to test a new audience, while Google Ads and SEO continue to bring most intent-led searches.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Where do ChatGPT ads appear?', answer: 'Ads appear as labelled sponsored placements below ChatGPT\'s answers, separate from the answer itself. Ads do not change the answer.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'chatgpt-ads-management-greater-noida',
  metaTitle: 'ChatGPT Ads Management in Greater Noida | High Horse',
  metaDescription: 'Test AI-led discovery with ChatGPT ads management in Greater Noida. Setup, creative and tracking with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Greater Noida to Test Visibility Among Research-Led Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Growing households and businesses in Greater Noida research purchases and services with AI tools. ChatGPT ads can help newer businesses test visibility among that audience.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can small businesses in Delhi advertise on ChatGPT?', answer: 'Self-serve access through Ads Manager has been announced for India, so smaller advertisers can start with a test budget. Eligibility and minimums can change, so we check current terms.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'chatgpt-ads-management-ghaziabad',
  metaTitle: 'ChatGPT Ads Management in Ghaziabad | High Horse',
  metaDescription: 'Test without overspending: ChatGPT ads management in Ghaziabad. Capped tests and reporting with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Ghaziabad to Test Without Overspending',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses with limited budgets should test new channels carefully. A capped ChatGPT ads test shows whether it brings enquiries before more is spent.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Do I get user conversation data?', answer: 'No. OpenAI says advertisers do not receive chats, history or personal details, only aggregate results such as impressions and clicks. We rely on your own site tracking to measure enquiries.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'chatgpt-ads-management-faridabad',
  metaTitle: 'ChatGPT Ads Management in Faridabad | High Horse',
  metaDescription: 'Test AI ads for B2B with ChatGPT ads management in Faridabad. Setup and tracking with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Faridabad to Test Alongside Search for B2B',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Buyers in Faridabad researching products and suppliers may start with AI tools. ChatGPT ads can be tested alongside search campaigns for B2B enquiries.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Is ChatGPT advertising better than Google Ads?', answer: 'Not necessarily. Google Ads captures high-intent searches and remains proven. ChatGPT ads are new, so we recommend testing them with a limited budget and comparing results.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'chatgpt-ads-management-gurugram',
  metaTitle: 'ChatGPT Ads Management in Gurugram | High Horse',
  metaDescription: 'Reach researchers with ChatGPT ads management in Gurugram. Setup, creative and reporting with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Gurugram to Reach Professionals at the Research Stage',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Professionals in Gurugram often use AI assistants to research providers. ChatGPT ads let service firms test reaching them at the research stage.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Can you guarantee leads from ChatGPT ads?', answer: 'No. The channel is new and results are uncertain. We test carefully, track enquiries and report honestly.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'chatgpt-ads-management-noida',
  metaTitle: 'ChatGPT Ads Management in Noida | High Horse',
  metaDescription: 'Test early with tracking: ChatGPT ads management in Noida. Setup, tracking and reporting with High Horse.',
  heroHeadline: 'ChatGPT Ads Management in Noida to Test Early with Tracking in Place',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right ChatGPT Ads Management Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Technology and ecommerce brands in Noida often adopt new channels early. ChatGPT ads are worth testing, but with tracking in place so results can be compared with existing channels.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry asks different questions, so we plan ChatGPT ads around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About ChatGPT Ads Management in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Who sees ChatGPT ads?', answer: 'Ads are shown to logged-in adults on the Free and Go plans. Paid plans such as Plus and Pro stay ad-free, so your audience is a subset of ChatGPT users.' }],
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
  console.log('\n7 ChatGPT Ads location pages seeded.')

  const serviceName = 'ChatGPT Ads'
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
