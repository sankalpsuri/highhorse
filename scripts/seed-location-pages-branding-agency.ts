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

const WHY_IMAGE_REF = 'image-642669ca1622cd9e9fe599447ad7a73554ba0277-2250x1803-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  strategy: 'M9 19V6l12-3v13 M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z',
  messaging: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  logo: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  identity: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
  guidelines: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  application: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  rebrand: 'M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0 1 14.85-3.36L23 10 M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Brand Discovery', body: 'We learn about your business, values, customers and what makes you different.' },
  { title: 'Research & Positioning', body: 'We review competitors and the market, and define how you should be positioned.' },
  { title: 'Messaging & Voice', body: 'We write your core message, tagline options and tone of voice.' },
  { title: 'Logo & Visual Identity', body: 'We design your logo, colours, typography and supporting visuals.' },
  { title: 'Guidelines & Rollout', body: 'We document brand guidelines and apply the identity across your website, social and marketing.' },
]
const sharedDiff = [
  'Strategy before design.',
  'Positioning based on research.',
  'Messaging and voice defined.',
  'Identity designed for digital use.',
  'Clear brand guidelines.',
  'Applied consistently across website, ads and social.',
]
const sharedCards = [
  { title: 'Brand Strategy & Positioning', description: 'Define who you serve, what you stand for and how you differ.', svgPath: SVG.strategy, featured: true },
  { title: 'Brand Messaging & Tone of Voice', description: 'Write the core message and voice used across your content.', svgPath: SVG.messaging, featured: false },
  { title: 'Logo Design', description: 'Design a logo that is clear, distinctive and works in every size.', svgPath: SVG.logo, featured: false },
  { title: 'Visual Identity System', description: 'Build colours, typography and visual elements into a consistent system.', svgPath: SVG.identity, featured: false },
  { title: 'Brand Guidelines', description: 'Document how the brand should be used by your team and partners.', svgPath: SVG.guidelines, featured: false },
  { title: 'Website & Social Brand Application', description: 'Apply the brand across your website, profiles and ad creatives.', svgPath: SVG.application, featured: false },
  { title: 'Rebranding & Brand Refresh', description: 'Update an existing brand while keeping the equity you have built.', svgPath: SVG.rebrand, featured: false },
]

const HERO = [
  'A strong brand makes marketing work harder. High Horse is a branding agency in {L} that helps businesses define who they are, how they sound and how they look, so customers recognise and trust them.',
  'From brand strategy and messaging to logo, visual identity and brand guidelines, we build a brand that is consistent across your website, ads and social media.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} build brands that are clear and consistent. We study your customers and competitors, define your positioning and voice, and build an identity that works across your website, ads, social and print.`
const baseFaqs = (loc: string) => [
  { question: 'What does a branding agency do?', answer: 'A branding agency helps businesses define their positioning and messaging and design an identity, including logo, colours and guidelines, used consistently across channels.' },
  { question: `Why does branding matter for businesses in ${loc}?`, answer: 'A clear brand helps customers recognise, remember and trust you, and makes marketing more effective.' },
  { question: `What branding services does High Horse provide in ${loc}?`, answer: 'High Horse offers brand strategy, messaging, logo design, visual identity, brand guidelines, brand application and rebranding.' },
  { question: 'Can you guarantee more sales from branding?', answer: 'No. Branding supports marketing and trust, but results depend on your offer, market and marketing. We focus on clarity and consistency.' },
  { question: 'Do you also provide marketing after branding?', answer: 'Yes. We offer SEO, ads, social media and web services so the new brand can be put to work.' },
  { question: `How much do branding services cost in ${loc}?`, answer: 'Pricing depends on scope and deliverables. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Branding Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Branding Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Branding Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Brand Strategy & Positioning', 'Logo, Identity & Guidelines', 'Consistent Brand Across Digital Channels'],
    heroCtaText: 'Get a Free Branding Consultation',
    heroPhoneCtaText: 'Talk to Our Brand Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Branding Agency',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Branding Process',
    processHeading: 'Our Proven Branding Process',
    processSubtext: 'Branding works when strategy comes before design. Our process moves from research to identity to rollout.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than a Logo – Branding That Supports Growth',
    choiceSubtext: 'At High Horse, we believe a brand should help you win customers. We build identity on strategy and make sure it works across the digital channels you use.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Branding agency project results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Brand identity project in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Branding Solutions from Strategy to Rollout',
    servicesSubtext: 'Every business needs a different brand. Our solutions cover strategy, identity and application across your channels.',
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
  location: 'Rajouri Garden, Delhi', slug: 'branding-agency-rajouri-garden-delhi',
  metaTitle: 'Branding Agency in Rajouri Garden | High Horse',
  metaDescription: 'Look consistent everywhere with a branding agency in Rajouri Garden. Strategy, logo and guidelines with High Horse.',
  heroHeadline: 'Branding Agency in Rajouri Garden to Look Consistent Everywhere',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses are known by reputation but look different on every sign, profile and website. Branding brings that together so customers recognise you everywhere.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Do small businesses in Rajouri Garden need branding?', answer: 'Yes. A consistent name, logo, colours and voice help customers recognise and trust any business. We scale the work to your size.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'branding-agency-delhi',
  metaTitle: 'Branding Agency in Delhi | High Horse',
  metaDescription: 'Stand out in a crowded market with a branding agency in Delhi. Positioning and identity with High Horse.',
  heroHeadline: 'Branding Agency in Delhi to Stand Out in a Crowded Market',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['In Delhi\'s crowded market, many businesses look and sound alike. Clear positioning and a distinct identity help customers remember and choose you.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'What is included in a branding project?', answer: 'Usually brand strategy, messaging, logo, visual identity and guidelines, with application to your website and social. The scope is agreed at the start.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'branding-agency-greater-noida',
  metaTitle: 'Branding Agency in Greater Noida | High Horse',
  metaDescription: 'Build a strong brand from day one with a branding agency in Greater Noida. Strategy and identity with High Horse.',
  heroHeadline: 'Branding Agency in Greater Noida to Build a Strong Brand from Day One',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['New businesses in Greater Noida have the chance to build a strong brand from the start. Early branding avoids costly changes later.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you refresh my existing brand?', answer: 'Yes. We can update your logo, look and messaging while keeping the recognition you already have.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'branding-agency-ghaziabad',
  metaTitle: 'Branding Agency in Ghaziabad | High Horse',
  metaDescription: 'Present a professional image with a branding agency in Ghaziabad. Refresh and rollout with High Horse.',
  heroHeadline: 'Branding Agency in Ghaziabad to Present a Professional Image',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses that have grown organically often need a refreshed, consistent look. Branding helps older businesses present a professional, modern image.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'How long does branding take?', answer: 'It depends on scope. A focused identity can take a few weeks, and a full strategy and rollout takes longer. We agree a timeline up front.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'branding-agency-faridabad',
  metaTitle: 'Branding Agency in Faridabad | High Horse',
  metaDescription: 'Communicate credibility with a branding agency in Faridabad. Identity and guidelines with High Horse.',
  heroHeadline: 'Branding Agency in Faridabad to Communicate Credibility to Bigger Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and traders in Faridabad often sell on quality but present themselves inconsistently. Branding helps communicate credibility to larger buyers.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Will you apply the brand to my website and ads?', answer: 'Yes. We can apply the identity to your website, social media and ad creatives, so the brand stays consistent.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'branding-agency-gurugram',
  metaTitle: 'Branding Agency in Gurugram | High Horse',
  metaDescription: 'Build trust with buyers: branding agency in Gurugram. Strategy, identity and rollout with High Horse.',
  heroHeadline: 'Branding Agency in Gurugram to Build Trust with Corporate Buyers',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['In Gurugram, polished presentation influences how professional and corporate buyers judge you. Branding builds a credible, consistent image.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Do I own the final brand assets?', answer: 'Ownership and file delivery terms are agreed in the proposal. We hand over the final files and guidelines at the end.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'branding-agency-noida',
  metaTitle: 'Branding Agency in Noida | High Horse',
  metaDescription: 'Keep a clear identity as you grow: branding agency in Noida. Identity and guidelines with High Horse.',
  heroHeadline: 'Branding Agency in Noida to Keep a Clear Identity as You Grow',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Branding Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida startups and technology brands change fast. Branding gives them a clear identity that can evolve without losing consistency.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different expectations, so we shape the brand around yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Branding Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can you build a brand for a new startup?', answer: 'Yes. We help startups define positioning and build an identity ready for launch and growth.' }],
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
  console.log('\n7 Branding Agency location pages seeded.')

  const serviceName = 'Branding Agency'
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
