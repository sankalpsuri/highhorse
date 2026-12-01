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
  adCreative: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  social: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
  banner: 'M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z M3 9h18',
  brochure: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  brand: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  presentation: 'M2 3h20 M2 3v14h20V3 M12 17v4 M8 21h8',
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
  { title: 'Brief & Brand Understanding', body: 'We learn about your brand, audience, offer and campaign goals, and collect any guidelines and assets.' },
  { title: 'Concept & Direction', body: 'We develop creative concepts and a visual direction for your approval before full production.' },
  { title: 'Design & Creative Development', body: 'We design the creatives in the formats and sizes you need, for social, ads, print or presentations.' },
  { title: 'Review & Refinement', body: 'We share designs for feedback and refine them within the agreed number of revisions.' },
  { title: 'Delivery, Testing & Optimization', body: 'We deliver production-ready files and, for ads, support testing of creative variations.' },
]
const sharedDiff = [
  'Creative built around your campaign goals and audience.',
  'Consistent branding across ads, social and print.',
  'Platform-ready formats and sizes.',
  'Clear concepts before full production.',
  'Support for testing creative variations.',
  'Transparent timelines and revision process.',
]
const sharedCards = [
  { title: 'Ad Creative Design', description: 'Design creatives for Google, Meta and other ad platforms in the required formats.', svgPath: SVG.adCreative, featured: true },
  { title: 'Social Media Graphics', description: 'Create posts, carousels and stories that match your brand and content plan.', svgPath: SVG.social, featured: false },
  { title: 'Banner & Display Ad Design', description: 'Design banners and display ads in multiple sizes for campaigns.', svgPath: SVG.banner, featured: false },
  { title: 'Brochures & Print Collateral', description: 'Design brochures, flyers, catalogues and other print material.', svgPath: SVG.brochure, featured: false },
  { title: 'Brand Identity Support', description: 'Support logo direction, colours, typography and templates for consistent creative.', svgPath: SVG.brand, featured: false },
  { title: 'Presentation & Pitch Design', description: 'Design presentations and pitch materials with clear structure.', svgPath: SVG.presentation, featured: false },
  { title: 'Creative Testing & Refresh', description: 'Create variations and refresh creative based on performance.', svgPath: SVG.testing, featured: false },
]

const HERO = [
  'Need creative that stops the scroll and communicates your message clearly? High Horse provides graphic design and creative ads services in {L} to help businesses build a consistent visual identity and run ad creatives that support their campaigns.',
  'From social posts and ad banners to brochures and campaign visuals, we design creative around your brand, audience and goals.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} turn ideas into clear, on-brand visuals. We start with your goals and audience, design creative for the right formats and platforms, and refine based on how it performs.`
const baseFaqs = (loc: string) => [
  { question: 'What does a graphic design and creative ads service include?', answer: 'It includes designing visuals such as ad creatives, social media graphics, banners, brochures and presentations that communicate your brand and campaign message.' },
  { question: `Why is good creative important for businesses in ${loc}?`, answer: 'Creative is often the first thing people notice. Clear, consistent visuals help your message get noticed and make your brand easier to recognise and trust.' },
  { question: `What graphic design and creative ads services does High Horse provide in ${loc}?`, answer: 'High Horse offers ad creative design, social media graphics, banner and display ads, brochures and print collateral, brand identity support, presentation design and creative testing.' },
  { question: 'Do you work to our brand guidelines?', answer: 'Yes. If you have brand guidelines, we follow them. If not, we can help define basic guidelines so your creative stays consistent.' },
  { question: 'How many revisions are included?', answer: 'The number of revisions depends on the agreed scope. We agree it in advance so timelines and expectations are clear.' },
  { question: `How much do graphic design and creative ads services cost in ${loc}?`, answer: 'Pricing depends on the number and type of designs, formats and revisions. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Graphic Design & Creative Ads',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Graphic Design & Creative Ads in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Graphic Design & Creative Ads',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Ad Creatives & Social Media Designs', 'Brand-Consistent Visuals', 'Creative Built for Campaign Goals'],
    heroCtaText: 'Get a Free Creative Consultation',
    heroPhoneCtaText: 'Talk to Our Design Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Graphic Design & Creative Ads',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Creative Process',
    processHeading: 'Our Proven Creative Process for Designs That Communicate',
    processSubtext: 'Good creative starts with a clear brief. Our process moves from understanding your brand to delivering and refining the final designs.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Pretty Designs – Creative That Supports Your Goals',
    choiceSubtext: 'At High Horse, we believe design should communicate and support results. We keep your message clear, your brand consistent and your formats platform-ready.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Creative ad campaign performance in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Brand design and creative results in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Creative Solutions for Your Brand and Campaigns',
    servicesSubtext: 'Every brand needs a different mix of creative. Our solutions cover ads, social media, print and presentations.',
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
  location: 'Rajouri Garden, Delhi', slug: 'graphic-design-creative-ads-rajouri-garden-delhi',
  metaTitle: 'Graphic Design & Creative Ads in Rajouri Garden | High Horse',
  metaDescription: 'Make your brand stand out with graphic design and creative ads in Rajouri Garden. Social posts, ads and print with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Rajouri Garden to Make Your Brand Stand Out',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden\'s busy markets and local businesses compete for attention both on the street and on screens. Strong visuals for offers, festive campaigns and social posts help your business stand out.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Can you design creative for festive and seasonal offers?', answer: 'Yes. We design offer-based creative for festivals, sales and seasonal campaigns across social media, ads and print.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'graphic-design-creative-ads-delhi',
  metaTitle: 'Graphic Design & Creative Ads in Delhi | High Horse',
  metaDescription: 'Get noticed with graphic design and creative ads in Delhi. Ads, banners and social creative with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Delhi for Visuals That Get Noticed',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['In a crowded market like Delhi, creative is often the first thing a customer notices in an ad or post. Clear, well-designed visuals help your message get noticed.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Do you design creative for Google, Meta and other ad platforms?', answer: 'Yes. We design ad creatives in the sizes and formats required by platforms such as Google Ads and Meta, and adapt them for different placements.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'graphic-design-creative-ads-greater-noida',
  metaTitle: 'Graphic Design & Creative Ads in Greater Noida | High Horse',
  metaDescription: 'Build a consistent look with graphic design and creative ads in Greater Noida. Brand-consistent creative with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Greater Noida to Build a Consistent Brand Look',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['New businesses and projects in Greater Noida need creative that builds recognition quickly. Consistent design across ads, social posts and brochures helps people remember your brand.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you create a visual identity for a new business in Greater Noida?', answer: 'We can support brand identity elements such as logo direction, colours, typography and templates so your creative stays consistent. The scope depends on your needs.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'graphic-design-creative-ads-ghaziabad',
  metaTitle: 'Graphic Design & Creative Ads in Ghaziabad | High Horse',
  metaDescription: 'Create clear, eye-catching ads with graphic design in Ghaziabad. Ad creative for each placement with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Ghaziabad for Clear, Attention-Grabbing Ad Creative',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses running offers, launches and local campaigns need creative that is clear at a glance. Well-designed ads and posts communicate the offer without confusion.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can you design both digital and print creative?', answer: 'Yes. We design social media graphics, ad creatives, brochures, flyers and other print collateral, with files prepared for the right output.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'graphic-design-creative-ads-faridabad',
  metaTitle: 'Graphic Design & Creative Ads in Faridabad | High Horse',
  metaDescription: 'Present products clearly with graphic design and creative ads in Faridabad. Catalogues, brochures and visuals with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Faridabad to Present Your Products Clearly',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and product businesses in Faridabad can use design to present products, catalogues and capabilities clearly. Good visual communication helps buyers understand what you offer.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you design product catalogues and brochures for manufacturers?', answer: 'Yes. We design catalogues, brochures and product sheets that present specifications and images clearly for B2B buyers.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'graphic-design-creative-ads-gurugram',
  metaTitle: 'Graphic Design & Creative Ads in Gurugram | High Horse',
  metaDescription: 'Build credible visuals with graphic design and creative ads in Gurugram. Presentations and ad creative with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Gurugram for Polished, Credible Brand Visuals',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram brands often sell to professional audiences who expect polished, credible visuals. Clean, consistent creative supports trust across ads, presentations and social media.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Can you design presentations and pitch decks?', answer: 'Yes. We design presentations and pitch materials with clear structure and consistent branding. The scope depends on content and revisions.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'graphic-design-creative-ads-noida',
  metaTitle: 'Graphic Design & Creative Ads in Noida | High Horse',
  metaDescription: 'Create ads for every platform with graphic design in Noida. Platform-ready creative with High Horse.',
  heroHeadline: 'Graphic Design & Creative Ads in Noida for Ad Creative That Fits Every Platform',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Graphic Design & Creative Ads Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Technology, ecommerce and creative-led brands in Noida rely on fresh visuals to keep campaigns engaging. We design ad creative and social content that fits each platform and format.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different visual needs, so we tailor creative to your brand and audience.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Graphic Design & Creative Ads in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'How do you test ad creative?', answer: 'We can create variations of visuals, headlines and layouts and compare their performance in your campaigns, as long as there is enough data for useful results.' }],
}

const allPages = [rajouriGarden, delhi, greaterNoida, ghaziabad, faridabad, gurugram, noida]

async function main() {
  // Seed location pages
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
  console.log('\n7 Graphic Design & Creative Ads location pages seeded.')

  // Seed serviceImageDefaults
  const serviceName = 'Graphic Design & Creative Ads'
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
