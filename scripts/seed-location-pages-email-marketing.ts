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

const WHY_IMAGE_REF = 'image-e0584312d42aae43d3a3033508494f3ca69544d7-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  strategy: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  list: 'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
  design: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  copy: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  automation: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  deliverability: 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3',
  testing: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Audience & Goal Planning', body: 'We define your goals, audience groups and the emails that will move customers towards enquiries, purchases or repeat business.' },
  { title: 'List Building & Segmentation', body: 'We plan consent-based ways to grow your list and segment it so each group receives relevant messages.' },
  { title: 'Email Design & Copy', body: 'We design clear, mobile-friendly emails and write copy that matches your brand and offer.' },
  { title: 'Automation & Campaign Setup', body: 'We set up campaigns and automated flows, such as welcome series and follow-ups, in your email platform.' },
  { title: 'Testing, Reporting & Optimization', body: 'We test subject lines and content, report on opens, clicks and conversions where tracking is available, and refine the programme.' },
]
const sharedDiff = [
  'Email strategy built around your goals and audience.',
  'Consent-based list building and segmentation.',
  'Clear, mobile-friendly design and copy.',
  'Automation flows for key customer moments.',
  'Deliverability and compliance awareness.',
  'Transparent reporting on engagement and conversions.',
]
const sharedCards = [
  { title: 'Email Strategy & Planning', description: 'Plan campaigns, calendars and flows around your goals and customer journey.', svgPath: SVG.strategy, featured: true },
  { title: 'List Building & Segmentation', description: 'Grow your list with consent and organise it into relevant segments.', svgPath: SVG.list, featured: false },
  { title: 'Campaign & Newsletter Design', description: 'Design clear, branded emails that work on mobile and desktop.', svgPath: SVG.design, featured: false },
  { title: 'Email Copywriting', description: 'Write subject lines and email copy that communicate your offer clearly.', svgPath: SVG.copy, featured: false },
  { title: 'Automation Flows', description: 'Set up flows such as welcome, abandoned cart, follow-up and win-back emails.', svgPath: SVG.automation, featured: false },
  { title: 'Deliverability & Compliance Support', description: 'Support authentication, list hygiene and consent practices.', svgPath: SVG.deliverability, featured: false },
  { title: 'A/B Testing & Reporting', description: 'Test variations and report on engagement and conversions.', svgPath: SVG.testing, featured: false },
]

const HERO = [
  'Want to reach customers directly and keep them engaged? High Horse provides email marketing services in {L} to help businesses plan campaigns, build subscriber lists and send relevant emails that support enquiries, sales and repeat business.',
  'From strategy, list building and email design to automation flows and reporting, we build email programmes around your audience and goals.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} use email as a reliable channel. We plan who to email and why, design clear messages, set up automations and review results, with attention to consent and deliverability.`
const baseFaqs = (loc: string) => [
  { question: 'What is email marketing?', answer: 'Email marketing is sending planned emails, such as newsletters, offers and automated flows, to people who have agreed to hear from your business.' },
  { question: `Why is email marketing important for businesses in ${loc}?`, answer: 'Email gives you a direct channel to customers and prospects that you own, and it can support repeat business, enquiries and customer retention at a low cost per message.' },
  { question: `What email marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers email strategy, list building and segmentation, campaign and newsletter design, copywriting, automation flows, deliverability support, A/B testing and reporting.' },
  { question: 'Do you follow consent and privacy rules?', answer: 'Yes. We recommend consent-based lists, clear unsubscribe options and responsible data handling in line with applicable requirements.' },
  { question: 'How long does it take to see results from email marketing?', answer: 'Early campaigns can show engagement quickly, but building a quality list and tuning automation takes time. Results depend on your audience, offer and list quality.' },
  { question: `How much do email marketing services cost in ${loc}?`, answer: 'Pricing depends on list size, number of campaigns and automations, and the platform used. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Email Marketing',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Email Marketing in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Email Marketing',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Campaigns & Newsletters', 'Automated Email Flows', 'List Growth & Performance Reporting'],
    heroCtaText: 'Get a Free Email Marketing Consultation',
    heroPhoneCtaText: 'Talk to Our Email Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Email Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Email Marketing Process',
    processHeading: 'Our Proven Email Marketing Process for Better Engagement',
    processSubtext: 'Good email marketing starts with the right audience and message. Our process covers planning, creation, automation and measurement.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Newsletters – Email That Supports Business Goals',
    choiceSubtext: 'At High Horse, we believe email should serve a clear purpose. We focus on relevance, consent and measurable outcomes rather than sending more emails.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Email marketing campaign performance in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Email marketing engagement results in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Email Marketing Solutions to Reach and Retain Customers',
    servicesSubtext: 'Every business has different audiences and goals. Our email marketing solutions cover strategy, creation, automation and reporting.',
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
  location: 'Rajouri Garden, Delhi', slug: 'email-marketing-services-rajouri-garden-delhi',
  metaTitle: 'Email Marketing Services in Rajouri Garden | High Horse',
  metaDescription: 'Stay connected with customers through email marketing services in Rajouri Garden. Campaigns, flows and reporting with High Horse.',
  heroHeadline: 'Email Marketing Services in Rajouri Garden to Stay Connected with Your Customers',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses already have customer phone numbers and emails from walk-ins, enquiries and past orders. Email helps you stay in touch with those customers through offers, updates and reminders.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Can I use email marketing if I only have a small customer list in Rajouri Garden?', answer: 'Yes. A small, engaged list can still work well. We help you collect emails with customer consent and plan simple campaigns that match your list size.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'email-marketing-services-delhi',
  metaTitle: 'Email Marketing Services in Delhi | High Horse',
  metaDescription: 'Reach customers directly with email marketing services in Delhi. Newsletters and automation with High Horse.',
  heroHeadline: 'Email Marketing Services in Delhi to Reach Customers Directly',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['With so many brands competing for attention in Delhi, email gives you a direct line to people who have already shown interest. Well-planned campaigns keep your business in front of them without relying on ad spend for every message.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Can you send emails from my existing email tool or platform?', answer: 'Yes. We can work with common email platforms such as Mailchimp, Klaviyo, HubSpot and Zoho Campaigns, or help you choose one that fits your needs.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'email-marketing-services-greater-noida',
  metaTitle: 'Email Marketing Services in Greater Noida | High Horse',
  metaDescription: 'Nurture prospects with email marketing services in Greater Noida. Nurture flows and follow-ups with High Horse.',
  heroHeadline: 'Email Marketing Services in Greater Noida to Nurture Prospects Until They Enquire',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Admissions, property launches and new product offers in Greater Noida often need repeated, well-timed communication. Email lets you send updates and follow-ups to interested prospects in an organised way.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can email marketing help with admissions or property enquiries?', answer: 'Yes. Email sequences can share course or project information, answer common questions and remind prospects of next steps such as visits or deadlines.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'email-marketing-services-ghaziabad',
  metaTitle: 'Email Marketing Services in Ghaziabad | High Horse',
  metaDescription: 'Bring customers back with email marketing services in Ghaziabad. Offers, reminders and flows with High Horse.',
  heroHeadline: 'Email Marketing Services in Ghaziabad to Bring Customers Back with Relevant Emails',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad retailers and service providers can use email for offers, reminders and repeat-purchase messages. Segmenting your list helps send each customer something relevant.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How do I build an email list in Ghaziabad without buying one?', answer: 'We recommend growing your list through website sign-ups, enquiry forms, in-store or event sign-ups and lead magnets, always with consent. We do not recommend buying lists.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'email-marketing-services-faridabad',
  metaTitle: 'Email Marketing Services in Faridabad | High Horse',
  metaDescription: 'Nurture long sales cycles with email marketing services in Faridabad. Nurture sequences and reporting with High Horse.',
  heroHeadline: 'Email Marketing Services in Faridabad to Nurture Long Sales Cycles',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and B2B sellers in Faridabad often have long buying cycles. Email nurture sequences keep prospects informed with product updates, case information and timely follow-ups.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can email marketing support B2B lead nurturing?', answer: 'Yes. Nurture sequences can share product information, updates and relevant content over time so prospects stay engaged until they are ready to enquire.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'email-marketing-services-gurugram',
  metaTitle: 'Email Marketing Services in Gurugram | High Horse',
  metaDescription: 'Reach decision-makers with email marketing services in Gurugram. Newsletters and nurture flows with High Horse.',
  heroHeadline: 'Email Marketing Services in Gurugram to Reach Decision-Makers with Relevant Emails',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram businesses often sell to professionals who value concise, relevant communication. Email newsletters and nurture flows help you share expertise and stay in front of decision-makers.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do you keep emails out of spam folders?', answer: "We follow good practice such as consent-based lists, authentication (SPF, DKIM, DMARC), relevant content and list hygiene. No one can guarantee inbox placement, but these steps help." }],
}
const noida: PageData = {
  location: 'Noida', slug: 'email-marketing-services-noida',
  metaTitle: 'Email Marketing Services in Noida | High Horse',
  metaDescription: 'Automate your emails with email marketing services in Noida. Welcome, cart and follow-up flows with High Horse.',
  heroHeadline: 'Email Marketing Services in Noida to Automate Emails Across the Buying Journey',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Email Marketing Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Ecommerce and technology brands in Noida can use email flows such as welcome series, cart reminders and product updates to support customers across the buying journey.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry communicates with customers differently, so we tailor email programmes to your audience.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Email Marketing Services in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can you set up automated email flows for my online store?', answer: 'Yes. Common flows include welcome emails, abandoned cart reminders, post-purchase follow-ups and win-back emails, set up through your email or ecommerce platform.' }],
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
  console.log('\n7 Email Marketing location pages seeded.')

  // Seed serviceImageDefaults for Email Marketing
  const serviceName = 'Email Marketing'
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
