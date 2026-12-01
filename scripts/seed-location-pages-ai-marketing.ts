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

const WHY_IMAGE_REF = 'image-58309fb427322f936c80118f48c8bf7e35d96a0b-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  aeo: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  geo: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  audit: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  content: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  schema: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
  automation: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  analytics: 'M18 20V10 M12 20V4 M6 20v-6',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'AI Visibility Audit', body: 'We review how your brand and competitors appear in AI answers and search results for your key questions.' },
  { title: 'Content & Entity Optimization', body: 'We structure content, schema and brand information so it is clearer and more useful to search and AI systems.' },
  { title: 'AI-Assisted Content & Workflows', body: 'We use AI tools to speed up research, drafts and reporting, with human editing and fact-checking.' },
  { title: 'Automation & Campaign Support', body: 'We set up automation for follow-up, reporting and routine tasks where it saves time.' },
  { title: 'Monitoring, Reporting & Refinement', body: 'We track visibility, traffic and enquiries and refine the approach as AI search changes.' },
]
const sharedDiff = [
  'AEO and GEO for AI search visibility.',
  'Human editing and fact-checking of all content.',
  'AI used where it adds value, not for its own sake.',
  'Technical SEO and schema as a foundation.',
  'Automation for routine tasks and follow-up.',
  'Honest reporting, with no guaranteed AI rankings.',
]
const sharedCards = [
  { title: 'AEO (Answer Engine Optimization)', description: 'Structure content to answer questions clearly for search and AI answers.', svgPath: SVG.aeo, featured: true },
  { title: 'GEO (Generative Engine Optimization)', description: 'Improve brand and content signals that generative search tools draw on.', svgPath: SVG.geo, featured: false },
  { title: 'AI Search Visibility Audit', description: 'Review how your brand appears in AI answers and where gaps exist.', svgPath: SVG.audit, featured: false },
  { title: 'AI-Assisted Content Creation', description: 'Use AI for research and drafts, with human editing and fact-checking.', svgPath: SVG.content, featured: false },
  { title: 'Schema & Technical SEO', description: 'Add structured data and technical foundations that help machines understand your site.', svgPath: SVG.schema, featured: false },
  { title: 'Marketing Automation & Workflows', description: 'Automate follow-up, reporting and routine marketing tasks.', svgPath: SVG.automation, featured: false },
  { title: 'Analytics & AI Reporting', description: 'Track visibility, traffic and enquiries, and report clearly.', svgPath: SVG.analytics, featured: false },
]

const HERO = [
  'Customers now search through Google, chat assistants and AI answers. High Horse is an AI marketing agency in {L} that helps businesses show up in AI-driven search and use AI tools to work faster, with human review.',
  'From AEO and GEO optimization to AI-assisted content, automation and reporting, we apply AI where it helps results and keep quality under human control.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} adapt to AI-driven search and use AI sensibly. We review how your brand appears in AI answers, improve the content and structure that those systems use, and apply AI tools in your workflow with human review.`
const baseFaqs = (loc: string) => [
  { question: 'What is an AI marketing agency?', answer: 'An AI marketing agency helps businesses appear in AI-driven search and uses AI tools in content, automation and analysis, with human oversight.' },
  { question: `Why does AI marketing matter for businesses in ${loc}?`, answer: 'More customers now research through AI assistants and AI answers, so clear, consistent and structured information helps your business be understood and considered.' },
  { question: `What AI marketing services does High Horse provide in ${loc}?`, answer: 'High Horse offers AEO, GEO, AI search visibility audits, AI-assisted content with human review, schema and technical SEO, automation and reporting.' },
  { question: 'Can you guarantee AI rankings or mentions?', answer: 'No. AI systems decide what they show and no one can guarantee mentions. We improve the signals within our control and report honestly.' },
  { question: 'How long does AI search work take to show results?', answer: 'It depends on your site, content and competition. Visibility changes can take months and measurement is still evolving.' },
  { question: `How much do AI marketing services cost in ${loc}?`, answer: 'Pricing depends on scope and tools. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'AI Marketing Agency',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `AI Marketing Agency in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'AI Marketing Agency',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['AEO & GEO for AI Search Visibility', 'AI-Assisted Content & Automation', 'Human Review & Clear Reporting'],
    heroCtaText: 'Get a Free AI Marketing Consultation',
    heroPhoneCtaText: 'Talk to Our AI Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why AI Marketing',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our AI Marketing Process',
    processHeading: 'Our Proven AI Marketing Process',
    processSubtext: 'AI changes how people find and evaluate businesses. Our process covers visibility in AI search and practical use of AI in your marketing.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Tools – AI Marketing With Human Judgement',
    choiceSubtext: 'At High Horse, we believe AI should support good marketing, not replace it. We use AI to save time and improve structure, and people review everything before it goes live.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `AI marketing campaign results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `AI marketing performance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Solutions for AI Search Visibility and AI-Supported Marketing',
    servicesSubtext: 'Every business is affected by AI search differently. Our solutions cover visibility in AI answers and practical use of AI in your marketing.',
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
  location: 'Rajouri Garden, Delhi', slug: 'ai-marketing-agency-rajouri-garden-delhi',
  metaTitle: 'AI Marketing Agency in Rajouri Garden | High Horse',
  metaDescription: 'Keep your business accurate in AI answers: AI marketing agency in Rajouri Garden. AEO, GEO and human review with High Horse.',
  heroHeadline: 'AI Marketing Agency in Rajouri Garden to Keep Your Business Accurate in AI Answers',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Rajouri Garden customers increasingly ask AI tools for nearby recommendations. AI marketing helps your business information stay accurate, consistent and easy for those tools to use.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'What does an AI marketing agency do in Rajouri Garden?', answer: 'It helps your business appear in AI-driven search, such as AI answers and chat assistants, and applies AI tools to content, automation and reporting.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'ai-marketing-agency-delhi',
  metaTitle: 'AI Marketing Agency in Delhi | High Horse',
  metaDescription: 'Answer what customers ask AI with an AI marketing agency in Delhi. AEO, GEO and content with High Horse.',
  heroHeadline: 'AI Marketing Agency in Delhi to Answer the Questions Customers Ask AI',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi customers use AI assistants to compare options before they contact anyone. AI marketing helps your content answer those questions clearly and consistently across the web.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Can you make my business appear in AI answers?', answer: 'We can improve the content, structure and brand signals that AI systems use, but no agency can guarantee inclusion in a given AI answer.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'ai-marketing-agency-greater-noida',
  metaTitle: 'AI Marketing Agency in Greater Noida | High Horse',
  metaDescription: 'Build AI search visibility early with an AI marketing agency in Greater Noida. AEO, GEO and schema with High Horse.',
  heroHeadline: 'AI Marketing Agency in Greater Noida to Build AI Search Visibility Early',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Newer businesses in Greater Noida can build AI search visibility early, before categories become crowded. AI marketing sets up the content and entity signals from the start.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Is AEO or GEO replacing SEO?', answer: 'No. Strong SEO remains the foundation. AEO and GEO build on it by structuring content for AI answers and generative search.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'ai-marketing-agency-ghaziabad',
  metaTitle: 'AI Marketing Agency in Ghaziabad | High Horse',
  metaDescription: 'Speed up marketing with an AI marketing agency in Ghaziabad. AI workflows and human review with High Horse.',
  heroHeadline: 'AI Marketing Agency in Ghaziabad to Speed Up Marketing Without Losing Quality',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses can use AI tools to produce marketing faster on limited teams. AI marketing adds editing, fact-checking and strategy so speed does not cost quality.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Do you write content with AI?', answer: 'We use AI for research and drafts where helpful. People edit, fact-check and approve all content before it is published.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'ai-marketing-agency-faridabad',
  metaTitle: 'AI Marketing Agency in Faridabad | High Horse',
  metaDescription: 'Be described clearly in AI search: AI marketing agency in Faridabad. AEO, GEO and schema with High Horse.',
  heroHeadline: 'AI Marketing Agency in Faridabad to Be Described Clearly in AI Search',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Buyers researching suppliers in Faridabad may now ask AI tools for options. AI marketing helps your company, products and certifications be described clearly and correctly online.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'How do you track AI visibility?', answer: 'We test key questions across AI tools and search, record how your brand appears over time and combine this with traffic and enquiry data. Measurement here is still developing.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'ai-marketing-agency-gurugram',
  metaTitle: 'AI Marketing Agency in Gurugram | High Horse',
  metaDescription: 'Be easier for AI tools to recommend: AI marketing agency in Gurugram. AEO, GEO and authority content with High Horse.',
  heroHeadline: 'AI Marketing Agency in Gurugram to Be Easier for AI Tools to Recommend',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram professionals use AI assistants to research providers. AI marketing builds the authority signals, structured content and reviews that make your brand easier to recommend.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'Can AI help automate our marketing tasks?', answer: 'Yes. We can set up automation for follow-up, reporting and routine tasks, and keep review steps where quality matters.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'ai-marketing-agency-noida',
  metaTitle: 'AI Marketing Agency in Noida | High Horse',
  metaDescription: 'Combine AI visibility and automation: AI marketing agency in Noida. AEO, GEO and automation with High Horse.',
  heroHeadline: 'AI Marketing Agency in Noida to Combine AI Visibility with Automation',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right AI Marketing Agency Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida technology and ecommerce brands adopt AI quickly. AI marketing combines AI search visibility, automation and measurement so tools support strategy.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry is asked different questions by AI tools, so we tailor the approach to yours.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About AI Marketing Agency in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Is it safe to use AI with my business data?', answer: 'We discuss what data is used and with which tools before starting, and avoid sharing sensitive information with tools you have not approved.' }],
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
  console.log('\n7 AI Marketing Agency location pages seeded.')

  const serviceName = 'AI Marketing Agency'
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
