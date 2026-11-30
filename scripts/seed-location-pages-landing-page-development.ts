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

const WHY_IMAGE_REF = 'image-6e9ce1fc479193f4eef915ce759d7aecc83f4313-1024x747-webp'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  strategy: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2 M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2 M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2 M9 14l2 2 4-4',
  design: 'M12 20h9 M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z',
  mobile: 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M12 18h.01',
  form: 'M4 4h16v16H4z M9 9h6 M9 13h6 M9 17h4',
  speed: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  tracking: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
  testing: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Goal & Audience Planning', body: 'We define the campaign goal, audience, offer and the action visitors should take.' },
  { title: 'Page Structure & Copy Direction', body: 'We plan the page structure, headline, key points and calls to action, with guidance on copy.' },
  { title: 'Design & Development', body: 'We design a clean, on-brand layout and develop a fast, mobile-first page.' },
  { title: 'Integration & Tracking Setup', body: 'We connect forms to your email or CRM and set up conversion tracking for forms, calls and clicks.' },
  { title: 'Launch, Testing & Optimization', body: 'We launch, test across devices and, where traffic allows, test variations to improve results.' },
]
const sharedDiff = [
  'Pages built around one clear goal per campaign.',
  'Mobile-first design and fast loading.',
  'Forms connected to your CRM or email.',
  'Conversion tracking from day one.',
  'Message match with your ads.',
  'Support for A/B testing and ongoing improvements.',
]
const sharedCards = [
  { title: 'Landing Page Strategy', description: 'Define the goal, offer, audience and page structure before design begins.', svgPath: SVG.strategy, featured: true },
  { title: 'Design & Copy Direction', description: 'Create focused layouts and guide headlines, key points and calls to action.', svgPath: SVG.design, featured: false },
  { title: 'Mobile-First Development', description: 'Build responsive pages that work well on phones, tablets and desktops.', svgPath: SVG.mobile, featured: false },
  { title: 'Form & CRM Integration', description: 'Connect forms to your CRM, email or messaging tools so leads reach your team.', svgPath: SVG.form, featured: false },
  { title: 'Speed Optimization', description: 'Optimise images, scripts and hosting settings for quick loading.', svgPath: SVG.speed, featured: false },
  { title: 'Tracking & Analytics Setup', description: 'Set up conversion tracking for forms, calls and button clicks.', svgPath: SVG.tracking, featured: false },
  { title: 'A/B Testing', description: 'Test headlines, offers and layouts when traffic allows.', svgPath: SVG.testing, featured: false },
]

const HERO = [
  'Need a landing page that turns campaign clicks into enquiries? High Horse provides landing page development services in {L} to help businesses launch fast, focused pages for ads, offers and lead-generation campaigns.',
  'From page strategy and design to development, form integration and tracking, we build landing pages around one clear goal.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} build landing pages that match their campaigns. We plan the message, design a focused layout, develop a fast page and connect forms and tracking so you can see what each page delivers.`
const baseFaqs = (loc: string) => [
  { question: 'What is a landing page and how is it different from a website page?', answer: 'A landing page is built for a single campaign goal, such as capturing enquiries, with minimal distractions. Website pages usually serve broader purposes.' },
  { question: `Why do businesses in ${loc} need landing pages for campaigns?`, answer: 'Landing pages keep campaign messaging consistent, give visitors one clear action and make performance easier to measure.' },
  { question: `What landing page services does High Horse provide in ${loc}?`, answer: 'High Horse offers landing page strategy, copy direction, design, development, form and CRM integration, speed and mobile optimization, tracking setup and A/B testing.' },
  { question: 'Which platforms do you build landing pages on?', answer: 'We can build on your existing website platform or as standalone pages, depending on your needs and technical setup.' },
  { question: 'How long does it take to build a landing page?', answer: 'It depends on content readiness, design complexity and integrations. We share a timeline after understanding your requirements.' },
  { question: `How much do landing page development services cost in ${loc}?`, answer: 'Pricing depends on the number of pages, design and integrations. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Landing Page Development',
    location: p.location,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Landing Pages in ${p.location}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Landing Page Development',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Fast, Mobile-First Pages', 'Forms & CRM Integration', 'Tracking & A/B Testing Ready'],
    heroCtaText: 'Get a Free Landing Page Consultation',
    heroPhoneCtaText: 'Talk to Our Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Consultation',
    whyEyebrow: 'Why Landing Pages',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Process',
    processHeading: 'Our Proven Landing Page Development Process',
    processSubtext: 'A landing page works when its goal, message and design are clear. Our process keeps every decision tied to the action you want visitors to take.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than a Pretty Page – Landing Pages Built to Capture Leads',
    choiceSubtext: 'At High Horse, we believe a landing page should do one job well. We keep messaging focused, remove distractions and make the next step easy.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Google Search Console performance – landing page growth in ${p.location}` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Google Search Console organic impressions – landing page results in ${p.location}` },
    ],
    servicesHeading: 'Complete Landing Page Solutions for Your Campaigns',
    servicesSubtext: 'Every campaign has a different goal and audience. Our landing page solutions cover strategy, design, development and measurement.',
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
  location: 'Rajouri Garden, Delhi', slug: 'landing-page-development-services-rajouri-garden-delhi',
  metaTitle: 'Landing Page Development in Rajouri Garden | High Horse',
  metaDescription: 'Turn campaign traffic into enquiries with landing page development in Rajouri Garden. Design, build and track with High Horse.',
  heroHeadline: 'Landing Page Development in Rajouri Garden to Turn Campaign Traffic into Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Businesses in Rajouri Garden often run ads for offers, events or seasonal promotions that need a dedicated page. A focused landing page keeps visitors on one clear message and one clear action.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Do I need a separate landing page for each offer?', answer: 'A dedicated page for each major offer or audience usually works best because the message can match the ad exactly. We advise on how many pages your campaigns need.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'landing-page-development-services-delhi',
  metaTitle: 'Landing Page Development in Delhi | High Horse',
  metaDescription: 'Get fast, focused campaign pages with landing page development in Delhi. Mobile-first pages with High Horse.',
  heroHeadline: 'Landing Page Development in Delhi for Fast, Focused Campaign Pages',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Running ads in Delhi means paying for clicks in a competitive market. A dedicated, fast landing page matched to your ad message helps you make more of each click.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Can you build landing pages that match my Google Ads?', answer: 'Yes. We build pages around the keywords and ad messages in your campaigns, so visitors see consistent messaging from the ad to the page.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'landing-page-development-services-greater-noida',
  metaTitle: 'Landing Page Development in Greater Noida | High Horse',
  metaDescription: 'Launch high-converting pages with landing page development in Greater Noida. Fast pages with forms and tracking from High Horse.',
  heroHeadline: 'Landing Page Development in Greater Noida to Launch High-Converting Pages Faster',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['New launches and admissions campaigns in Greater Noida need pages that explain the offer quickly and capture enquiries. We design landing pages around a single goal.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'How quickly can a landing page be built?', answer: 'Timelines depend on content, design and integrations. A simple campaign page can often be built faster than a full website, and we agree a schedule before starting.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'landing-page-development-services-ghaziabad',
  metaTitle: 'Landing Page Development in Ghaziabad | High Horse',
  metaDescription: 'Give your ads a page that converts with landing page development in Ghaziabad. Message-matched pages from High Horse.',
  heroHeadline: 'Landing Page Development in Ghaziabad to Give Your Ads a Page That Converts',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Many Ghaziabad businesses send ad traffic to their homepage, where visitors can get distracted. A landing page built for one offer and one form gives visitors a direct path to enquire.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Will my landing page work on mobile?', answer: 'Yes. We design mobile-first and test pages on common devices, since many campaign visitors arrive from phones.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'landing-page-development-services-faridabad',
  metaTitle: 'Landing Page Development in Faridabad | High Horse',
  metaDescription: 'Build pages around one clear goal with landing page development in Faridabad. Forms and CRM integration with High Horse.',
  heroHeadline: 'Landing Page Development in Faridabad for Pages Built Around One Clear Goal',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Whether you are promoting a product, a service or a B2B enquiry in Faridabad, a landing page built for that goal keeps messaging consistent from ad to form.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can landing pages connect to my CRM or email?', answer: 'Yes. Forms can be connected to your CRM, email or WhatsApp workflows so leads reach your team without delays.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'landing-page-development-services-gurugram',
  metaTitle: 'Landing Page Development in Gurugram | High Horse',
  metaDescription: 'Make every campaign click count with landing page development in Gurugram. Fast, tracked pages with High Horse.',
  heroHeadline: 'Landing Page Development in Gurugram to Make Every Campaign Click Count',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram campaigns often target specific audiences, such as decision-makers or buyers. A tailored landing page speaks directly to them and makes the next step easy.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Can you A/B test different landing page versions?', answer: 'Yes. We can create variants of headlines, offers and layouts and test them, as long as there is enough traffic for useful results.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'landing-page-development-services-noida',
  metaTitle: 'Landing Page Development in Noida | High Horse',
  metaDescription: 'Capture leads from every campaign with landing page development in Noida. Pages with tracking and testing from High Horse.',
  heroHeadline: 'Landing Page Development in Noida to Capture Leads from Every Campaign',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Landing Page Development Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Product launches, app downloads and lead-generation campaigns in Noida need pages that load quickly and work on every device. We build landing pages for speed, clarity and tracking.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry runs different campaigns, so we build landing pages around your offer and audience.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Landing Page Development in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you handle tracking and analytics for landing pages?', answer: 'Yes. We set up conversion tracking for forms, calls and button clicks with tools such as Google Analytics and Google Tag Manager, so you can see what each page delivers.' }],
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
  console.log('\n7 Landing Page Development location pages seeded.')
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
