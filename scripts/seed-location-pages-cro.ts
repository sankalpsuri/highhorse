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

const WHY_IMAGE_REF = 'image-a98ded84e28b68c9874e255e0c25e16c77c353ed-2000x1333-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  audit: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2 M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2 M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2 M9 14l2 2 4-4',
  behaviour: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  landing: 'M3 3h18v18H3z M3 9h18 M9 21V9',
  form: 'M4 4h16v16H4z M9 9h6 M9 13h6 M9 17h4',
  testing: 'M18 20V10 M12 20V4 M6 20v-6',
  checkout: 'M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6 M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  reporting: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Conversion Audit & Tracking Review', body: 'We review your analytics setup, conversion goals, pages and funnels to see where visitors drop off.' },
  { title: 'User Behaviour Analysis', body: 'We study how visitors use your site through analytics and, where appropriate, heatmaps, recordings and surveys.' },
  { title: 'Hypothesis & Test Planning', body: 'We turn findings into prioritised ideas for pages, forms, copy and layout, with a clear plan to test them.' },
  { title: 'Implementation & A/B Testing', body: 'We implement improvements and run tests where traffic allows, comparing versions against agreed goals.' },
  { title: 'Analysis & Reporting', body: 'We report on what worked and what did not, and plan the next round of improvements.' },
]
const sharedDiff = [
  'Audit-led approach based on your analytics and user behaviour.',
  'Focus on forms, calls to action and key journeys.',
  'Prioritised test plans tied to business goals.',
  'A/B testing where traffic supports it.',
  'Collaboration with design and development teams.',
  'Transparent reporting on tests and results.',
]
const sharedCards = [
  { title: 'CRO Audit & Analytics Setup', description: 'Review conversion goals and set up tracking so you can see what is working.', svgPath: SVG.audit, featured: true },
  { title: 'User Behaviour Analysis', description: 'Study how visitors move through your pages and where they drop off.', svgPath: SVG.behaviour, featured: false },
  { title: 'Landing Page Optimization', description: 'Improve messaging, layout and calls to action on key pages.', svgPath: SVG.landing, featured: false },
  { title: 'Form & CTA Optimization', description: 'Simplify forms and improve button copy and placement.', svgPath: SVG.form, featured: false },
  { title: 'A/B & Multivariate Testing', description: 'Test variations of pages and elements against clear goals.', svgPath: SVG.testing, featured: false },
  { title: 'Checkout & Funnel Optimization', description: 'Reduce friction in carts, checkouts and multi-step enquiry journeys.', svgPath: SVG.checkout, featured: false },
  { title: 'Reporting & Insights', description: 'Report on test results and conversion trends in clear terms.', svgPath: SVG.reporting, featured: false },
]

const HERO = [
  'Is your website getting visitors but not enough enquiries or sales? High Horse provides conversion rate optimization services in {L} to help businesses understand why visitors leave and improve the pages, forms and journeys that influence conversions.',
  'From analytics and user behaviour analysis to testing and page improvements, we use data to find opportunities and make changes step by step.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} get more from the traffic they already have. We review your analytics, pages and user journeys, then plan and test changes that make it easier for visitors to take action.`
const baseFaqs = (loc: string) => [
  { question: 'What is conversion rate optimization (CRO)?', answer: 'CRO is the process of improving your website or landing pages so a higher percentage of visitors complete a desired action, such as filling a form, calling or buying.' },
  { question: `Why is CRO important for businesses in ${loc}?`, answer: 'Traffic can be costly to earn. CRO helps you get more enquiries or sales from the visitors you already have, which can make marketing spend more effective.' },
  { question: `What CRO services does High Horse provide in ${loc}?`, answer: 'High Horse offers CRO audits, analytics and tracking setup, user behaviour analysis, landing page and form optimization, A/B testing, checkout and funnel optimization, and reporting.' },
  { question: 'Can you guarantee a specific increase in conversions?', answer: 'No. Results depend on your traffic, offer, market and testing outcomes. We use data to find opportunities and report results honestly.' },
  { question: 'How long does CRO take to show results?', answer: 'Audits and quick fixes can be done in weeks, while testing may take longer depending on traffic. CRO is an ongoing process.' },
  { question: `How much do CRO services cost in ${loc}?`, answer: 'Pricing depends on website size, traffic, tools and the scope of testing. Contact High Horse for a customized CRO proposal.' },
]

function buildPage(p: PageData) {
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Conversion Rate Optimization',
    location: p.location,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `CRO in ${p.location}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Conversion Rate Optimization',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Data-Driven Website Audits', 'Landing Page, Form & Funnel Optimization', 'A/B Testing & Ongoing Improvement'],
    heroCtaText: 'Get a Free CRO Audit',
    heroPhoneCtaText: 'Talk to Our CRO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Audit',
    whyEyebrow: 'Why CRO',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our CRO Process',
    processHeading: 'Our Proven CRO Process for Better Website Conversions',
    processSubtext: 'Good CRO starts with understanding behaviour before changing pages. Our process moves from data to hypotheses to tested improvements.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Design Tweaks – CRO Built on Data',
    choiceSubtext: 'At High Horse, we believe CRO should be driven by evidence, not opinions. We measure first, change with purpose and report honestly on what the data shows.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Google Search Console performance – CRO growth in ${p.location}` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Google Search Console organic impressions – CRO results in ${p.location}` },
    ],
    servicesHeading: 'Complete Conversion Optimization Solutions for Your Website',
    servicesSubtext: 'Every website converts differently. Our CRO solutions cover the steps that influence whether a visitor becomes a lead or customer.',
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
  location: 'Rajouri Garden, Delhi', slug: 'conversion-rate-optimization-services-rajouri-garden-delhi',
  metaTitle: 'Conversion Rate Optimization (CRO) in Rajouri Garden | High Horse',
  metaDescription: 'Turn more visitors into enquiries with CRO services in Rajouri Garden. Audits, testing and reporting with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Rajouri Garden to Turn More Visitors into Enquiries',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses already get website visitors but see few calls or enquiries. CRO looks at why visitors leave and what changes could make it easier for them to act.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with websites across industries in Rajouri Garden. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'How do I know if my Rajouri Garden website needs CRO?', answer: 'Common signs are good traffic but few enquiries, high bounce rates, abandoned forms or carts, and low conversion from ad clicks. An audit confirms where the problem is.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'conversion-rate-optimization-services-delhi',
  metaTitle: 'Conversion Rate Optimization (CRO) in Delhi | High Horse',
  metaDescription: 'Improve what your website converts with CRO services in Delhi. Data-driven page and form optimization with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Delhi to Improve What Your Website Converts',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['In a market as competitive as Delhi, getting traffic is only half the job. Conversion rate optimization focuses on turning more of your existing visitors into enquiries, sign-ups or sales.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with websites across industries in Delhi. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Does CRO work for service businesses as well as online stores?', answer: 'Yes. Service businesses can improve enquiry forms, calls and bookings, while online stores can improve product pages, carts and checkout.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'conversion-rate-optimization-services-greater-noida',
  metaTitle: 'Conversion Rate Optimization (CRO) in Greater Noida | High Horse',
  metaDescription: 'Build a website that converts with CRO services in Greater Noida. Improve pages, forms and CTAs with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Greater Noida for Websites Built to Convert',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Businesses in Greater Noida often invest in ads and SEO to bring in visitors. CRO helps make sure your pages, forms and calls to action give those visitors a clear reason and an easy way to act.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with websites across industries in Greater Noida. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'How much traffic does my Greater Noida website need for A/B testing?', answer: 'Reliable A/B tests need enough visitors and conversions to show meaningful differences. If traffic is low, we start with analytics, usability reviews and best-practice changes.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'conversion-rate-optimization-services-ghaziabad',
  metaTitle: 'Conversion Rate Optimization (CRO) in Ghaziabad | High Horse',
  metaDescription: 'Get more from your traffic with CRO services in Ghaziabad. Audit, test and improve with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Ghaziabad to Get More from the Traffic You Already Have',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['If your Ghaziabad website gets traffic but few leads, small issues like slow pages, long forms or unclear offers may be the cause. CRO identifies and tests fixes for them.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with websites across industries in Ghaziabad. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can CRO improve the quality of leads, not just the number?', answer: 'Yes. Forms, qualifying questions and messaging can be adjusted so the leads you receive better match your ideal customers.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'conversion-rate-optimization-services-faridabad',
  metaTitle: 'Conversion Rate Optimization (CRO) in Faridabad | High Horse',
  metaDescription: 'Reduce drop-offs with CRO services in Faridabad. Fix friction in forms and funnels with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Faridabad to Reduce Drop-Offs and Increase Actions',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Whether you sell products or generate B2B enquiries, a Faridabad website needs to make the next step obvious. CRO reviews how buyers move through your pages and where they drop off.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with websites across industries in Faridabad. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can CRO help B2B websites in Faridabad generate more enquiries?', answer: 'Yes. We review product and service pages, enquiry forms, trust signals and calls to action to make it easier for business buyers to contact you.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'conversion-rate-optimization-services-gurugram',
  metaTitle: 'Conversion Rate Optimization (CRO) in Gurugram | High Horse',
  metaDescription: 'Get more value from every visitor with CRO services in Gurugram. A/B testing and funnel improvements with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Gurugram to Get More Value from Every Visitor',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Paid and organic traffic in Gurugram can be expensive, so improving how well your site converts matters. CRO helps you get more value from every visitor.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with websites across industries in Gurugram. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How is CRO different from SEO and paid advertising?', answer: 'SEO and ads bring visitors to your site, while CRO improves what happens after they arrive. The three work best together.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'conversion-rate-optimization-services-noida',
  metaTitle: 'Conversion Rate Optimization (CRO) in Noida | High Horse',
  metaDescription: 'Improve conversions across your funnel with CRO services in Noida. Improve checkout and enquiry journeys with High Horse.',
  heroHeadline: 'Conversion Rate Optimization (CRO) in Noida to Improve Conversions Across Your Funnel',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Conversion Rate Optimization (CRO) Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida ecommerce and technology websites often have many pages and user paths. CRO uses data and testing to find which pages and steps hold back conversions.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with websites across industries in Noida. Each industry has different conversion goals, from enquiries to bookings to sales, so we tailor CRO to your funnel.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Conversion Rate Optimization (CRO) in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you use tools such as heatmaps and session recordings?', answer: 'Where appropriate we use analytics, heatmaps, session recordings and surveys to understand behaviour, subject to your consent and privacy requirements.' }],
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
  console.log('\n7 CRO location pages seeded.')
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
