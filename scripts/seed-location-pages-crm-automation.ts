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

const WHY_IMAGE_REF = 'image-9f82f90dfd2b26a9591354298d0739e50a289f64-736x736-avif'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  setup: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  pipeline: 'M18 20V10 M12 20V4 M6 20v-6',
  capture: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13',
  followup: 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3',
  routing: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  reporting: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
  training: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Process & Requirements Review', body: 'We map how leads arrive, who handles them and where they get stuck, and define what the CRM needs to do.' },
  { title: 'CRM Setup & Pipeline Design', body: 'We configure your CRM, fields and pipeline stages to match your sales process.' },
  { title: 'Integrations & Lead Capture', body: 'We connect website forms, landing pages and ad lead forms so leads flow into the CRM automatically.' },
  { title: 'Workflow Automation & Follow-Ups', body: 'We set up lead routing, task reminders and follow-up messages, with consent and opt-out options.' },
  { title: 'Training, Reporting & Optimization', body: 'We train your team, build reporting dashboards and refine the workflows as you use them.' },
]
const sharedDiff = [
  'Setup built around your existing sales process.',
  'Integrations with forms, landing pages and ad lead forms.',
  'Lead routing and follow-up automation.',
  'Clear pipelines and reporting for managers.',
  'Consent and data-handling awareness.',
  'Team training and ongoing support.',
]
const sharedCards = [
  { title: 'CRM Setup & Configuration', description: 'Set up your CRM with the fields, users and permissions your team needs.', svgPath: SVG.setup, featured: true },
  { title: 'Pipeline & Stage Design', description: 'Design pipeline stages that reflect how your leads move to a sale.', svgPath: SVG.pipeline, featured: false },
  { title: 'Lead Capture Integrations', description: 'Connect forms, landing pages and ad lead forms to the CRM.', svgPath: SVG.capture, featured: false },
  { title: 'Follow-Up & Task Automation', description: 'Automate reminders and follow-up messages to keep leads moving.', svgPath: SVG.followup, featured: false },
  { title: 'Lead Routing & Assignment', description: 'Assign leads to team members based on rules such as source or location.', svgPath: SVG.routing, featured: false },
  { title: 'Reporting Dashboards', description: 'Track leads, stages and conversions in dashboards managers can use.', svgPath: SVG.reporting, featured: false },
  { title: 'Team Training & Support', description: 'Train your team and support them as they adopt the system.', svgPath: SVG.training, featured: false },
]

const HERO = [
  'Are leads getting lost between forms, calls and spreadsheets? High Horse provides CRM automation services in {L} to help businesses capture leads, organise pipelines and automate follow-ups.',
  'From CRM setup and integrations to workflow automation and reporting, we build a system around how your team sells.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} bring order to lead management. We review how enquiries arrive and are handled today, then set up a CRM and automations that capture leads, assign them and keep follow-ups on track.`
const baseFaqs = (loc: string) => [
  { question: 'What is CRM automation?', answer: 'CRM automation uses software rules to capture leads, update records, assign tasks, send follow-ups and report on the sales pipeline, reducing manual work.' },
  { question: `Why is CRM automation important for businesses in ${loc}?`, answer: 'It helps teams respond faster, avoid missed follow-ups and see which leads and channels perform, so sales effort is better organised.' },
  { question: `What CRM automation services does High Horse provide in ${loc}?`, answer: 'High Horse offers CRM selection support, setup and configuration, lead capture integrations, pipeline design, follow-up automation, reporting dashboards and team training.' },
  { question: 'Do you handle data privacy and consent?', answer: 'We set up forms and messaging with consent and opt-out options in line with applicable requirements, and we advise you on responsible handling of customer data.' },
  { question: 'How long does CRM automation setup take?', answer: 'It depends on your sales process, the number of integrations and data to migrate. We share a timeline after reviewing your requirements.' },
  { question: `How much do CRM automation services cost in ${loc}?`, answer: 'Pricing depends on the CRM platform, integrations, workflows and training needed. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'CRM Automation',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `CRM Automation in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'CRM Automation',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Lead Capture & Pipeline Setup', 'Automated Follow-Ups & Task Reminders', 'Reporting & Team Visibility'],
    heroCtaText: 'Get a Free CRM Consultation',
    heroPhoneCtaText: 'Talk to Our Automation Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why CRM Automation',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our CRM Automation Process',
    processHeading: 'Our Proven CRM Automation Process',
    processSubtext: 'Automation works best when it follows a clear sales process. Our approach starts with how your team works today.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Software – Automation Built Around Your Sales Process',
    choiceSubtext: 'At High Horse, we believe automation should make your team\'s work easier, not more complicated. We start with your process and automate the repetitive parts.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Google Search Console performance – CRM automation growth in ${L}` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Google Search Console organic impressions – CRM automation results in ${L}` },
    ],
    servicesHeading: 'Complete CRM Solutions to Manage Leads and Follow-Ups',
    servicesSubtext: 'Every sales team works differently. Our CRM solutions cover setup, integrations, automation and reporting.',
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
  location: 'Rajouri Garden, Delhi', slug: 'crm-automation-services-rajouri-garden-delhi',
  metaTitle: 'CRM Automation in Rajouri Garden | High Horse',
  metaDescription: 'Capture and follow up leads faster with CRM automation in Rajouri Garden. Setup, integrations and reporting with High Horse.',
  heroHeadline: 'CRM Automation in Rajouri Garden to Capture and Follow Up Leads Faster',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses receive enquiries by phone, WhatsApp, forms and walk-ins, and some get lost along the way. A CRM with simple automation keeps every lead in one place with a clear follow-up.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Can CRM automation capture leads from WhatsApp and forms in Rajouri Garden?', answer: 'Yes, where the tools support it. Website forms, ad lead forms and messaging channels can often be connected to your CRM so leads are recorded automatically.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'crm-automation-services-delhi',
  metaTitle: 'CRM Automation in Delhi | High Horse',
  metaDescription: 'Connect leads and sales with CRM automation in Delhi. Pipelines and follow-ups with High Horse.',
  heroHeadline: 'CRM Automation in Delhi to Connect Leads, Sales and Follow-Ups',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['As enquiries grow across channels, manual tracking in sheets and chats becomes hard to manage. CRM automation brings leads, follow-ups and reporting into one system.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Which CRM platforms do you work with?', answer: 'We can work with common platforms such as HubSpot, Zoho CRM and Salesforce, and recommend one based on your team size, budget and needs.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'crm-automation-services-greater-noida',
  metaTitle: 'CRM Automation in Greater Noida | High Horse',
  metaDescription: 'Build a smoother sales process with CRM automation in Greater Noida. Setup and workflows with High Horse.',
  heroHeadline: 'CRM Automation in Greater Noida to Build a Smoother Sales Process',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Education, real estate and service businesses in Greater Noida often manage many leads at once. Automation helps assign leads, send timely follow-ups and track every stage.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can CRM automation help with admissions or property enquiries?', answer: 'Yes. We can set up pipelines, follow-up reminders and automated messages for stages like enquiry, visit and decision.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'crm-automation-services-ghaziabad',
  metaTitle: 'CRM Automation in Ghaziabad | High Horse',
  metaDescription: 'Stop losing leads with CRM automation in Ghaziabad. Follow-up reminders and routing with High Horse.',
  heroHeadline: 'CRM Automation in Ghaziabad to Stop Leads Falling Through the Gaps',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Slow or missed follow-ups can cost enquiries. CRM automation helps Ghaziabad teams respond quickly with reminders, assignments and automated messages.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How do automated follow-ups work?', answer: 'Rules can send emails, messages or task reminders when a lead enters a stage or does not respond. We set them up so follow-ups stay timely but not excessive.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'crm-automation-services-faridabad',
  metaTitle: 'CRM Automation in Faridabad | High Horse',
  metaDescription: 'Automate repetitive sales tasks with CRM automation in Faridabad. Workflows and reminders with High Horse.',
  heroHeadline: 'CRM Automation in Faridabad to Automate Repetitive Sales Tasks',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and traders in Faridabad often handle repeat quotes and long sales cycles. A CRM keeps quotes, follow-ups and customer history organised.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can a CRM help with quotes and repeat customers?', answer: 'Yes. A CRM can store customer history, quote status and follow-up dates so your team can manage repeat business and long sales cycles.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'crm-automation-services-gurugram',
  metaTitle: 'CRM Automation in Gurugram | High Horse',
  metaDescription: 'Manage leads at scale with CRM automation in Gurugram. Lead routing and dashboards with High Horse.',
  heroHeadline: 'CRM Automation in Gurugram to Manage Leads at Scale',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Sales teams in Gurugram need clear pipelines and reporting. CRM automation helps route leads, track deal stages and give managers visibility.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Can leads be assigned automatically to sales team members?', answer: 'Yes. Lead routing rules can assign leads based on factors such as source, location or product interest.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'crm-automation-services-noida',
  metaTitle: 'CRM Automation in Noida | High Horse',
  metaDescription: 'Streamline lead management with CRM automation in Noida. Forms, ads and CRM integrations with High Horse.',
  heroHeadline: 'CRM Automation in Noida to Streamline Lead Management',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right CRM Automation Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Fast-growing teams in Noida often outgrow spreadsheets and ad hoc tools. We set up CRM workflows and integrations so lead data moves between forms, ads, email and sales automatically.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has a different sales cycle, so we tailor the CRM and automations to yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About CRM Automation in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can you connect my ads and website to the CRM?', answer: 'Yes. We can connect website forms, landing pages and ad lead forms to your CRM so lead source and details are captured automatically.' }],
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
  console.log('\n7 CRM Automation location pages seeded.')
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
