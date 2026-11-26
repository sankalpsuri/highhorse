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

const AEO_GEO_PROCESS_STEPS = [
  { title: 'Conversational Search Optimization', body: 'Identify natural-language questions and conversational queries your audience may use when researching products, services, or solutions.' },
  { title: 'Content Structuring for AI Platforms', body: 'Create content frameworks with clear headings, direct explanations, useful context, and logical relationships that make information easier to interpret.' },
  { title: 'Entity-Based SEO Optimization', body: 'Strengthen how search systems recognise your brand, services, expertise, and relationships within a broader topic area.' },
  { title: 'Structured Data Implementation', body: 'Use relevant schema markup to provide search engines with additional context about eligible pages and entities. Structured data does not guarantee rich results or AI citations.' },
  { title: 'Topical Authority Development', body: 'Build useful content around subjects your business genuinely understands, connecting core service pages with supporting resources and detailed answers.' },
  { title: 'AI Search Visibility Monitoring', body: 'Monitor available AI-search and organic-search signals to understand how your brand is represented, identify content gaps, and refine the strategy.' },
]

const AEO_GEO_SERVICE_CARDS = [
  { title: 'Answer Engine Optimization (AEO)', description: 'Structure and optimise website content so search systems can identify clear answers and consider them for snippets, knowledge panels, and instant results.', svgPath: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z', featured: true },
  { title: 'Generative Engine Optimization (GEO)', description: 'Strengthen content, authority signals, and entity recognition to help generative search systems understand your brand and its relevance.', svgPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8', featured: false },
  { title: 'AI Search Optimization', description: 'Align your digital presence with conversational queries, semantic relevance, and machine-readable content formats to support AI-powered discovery.', svgPath: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z', featured: false },
  { title: 'Featured Snippet Optimization', description: 'Organise page content around clear questions and concise explanations to improve its suitability for featured snippet opportunities. Search engines decide what is displayed.', svgPath: 'M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM3 9h18M9 21V9', featured: false },
  { title: 'Knowledge Graph & Entity Optimization', description: 'Strengthen signals that help search engines understand your business, expertise, services, and relationships with relevant topics and entities.', svgPath: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98', featured: false },
  { title: 'AI Content Structuring & Semantic SEO', description: 'Create logically organised, semantically relevant content that helps search engines and AI systems interpret, organise, and retrieve useful information.', svgPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M10 12l-2 2 2 2M14 12l2 2-2 2', featured: false },
]

const AEO_GEO_DIFFERENTIATORS = [
  'Understanding of AI-driven search developments.',
  'Structured content frameworks designed for clear information extraction.',
  'Integration of SEO, AEO, and GEO strategies.',
  'A performance-focused digital marketing approach.',
  'Ongoing review of available AI-search visibility signals.',
]

const SHARED_INDUSTRIES = [
  'E-commerce & D2C Brands', 'Healthcare & Doctors', 'Education & EdTech',
  'Real Estate & Property Developers', 'Fashion & Apparel', 'Jewellery & Luxury Goods',
  'Technology & SaaS', 'Manufacturing & Industrial', 'Finance & Lending',
  'Hospitality & Travel', 'Food & Beverage', 'Automobile & Auto Parts',
  'Beauty & Personal Care', 'Consumer Electronics', 'Home Decor & Interior Brands',
  'Fitness & Wellness', 'Solar & Renewable Energy', 'NGOs & Non-Profits',
  'Legal & Consulting Services', 'Media & Entertainment',
]

const WHY_IMAGE_REF = 'image-58309fb427322f936c80118f48c8bf7e35d96a0b-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroParagraph2: string
  whyLocalParagraph: string
  whyImportantParagraph: string
  choiceSubtext: string
  faq1Answer: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'AEO & GEO Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `AEO & GEO Services in ${L}`,
    heroHeadline: `AEO & GEO Services for the Next Generation of Search in ${L}`,
    heroHighlight: 'Next Generation of Search',
    heroParagraphs: [
      'Search is no longer limited to traditional search engines. Customers discover information through AI systems, conversational interfaces, and generative search platforms.',
      cfg.heroParagraph2,
    ],
    heroPoints: [
      'Answer Engine Optimization',
      'Generative Engine Optimization',
      'AI Search Visibility',
    ],
    heroCtaText: 'Get Your Search Leak Map',
    heroPhoneCtaText: 'Talk to Our Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Understanding AEO & GEO',
    whyHeading: 'AEO Services by High Horse: Get Found in AI Answers',
    whyParagraphs: [
      'High Horse helps businesses optimise their digital presence through Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). We work to make brand information clear, relevant, and structured so search engines and AI-powered platforms can better understand your business.',
      cfg.whyLocalParagraph,
      cfg.whyImportantParagraph,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Approach',
    processHeading: 'Our Approach to AI Search Optimization',
    processSubtext: 'High Horse helps brands prepare their digital presence for AI-driven search ecosystems through a structured strategy.',
    processSteps: AEO_GEO_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'Why Choose High Horse',
    choiceHeading: `Why Choose High Horse for AEO & GEO in ${L}`,
    choiceSubtext: cfg.choiceSubtext,
    differentiators: AEO_GEO_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – AEO & GEO growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Industrial Materials Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – AEO & GEO results in ${L}`,
      },
    ],

    servicesHeading: 'Our AEO & GEO Services',
    servicesSubtext: 'Our services are designed to position your brand for modern discovery—across AI-driven answers, search features, and conversational results.',
    serviceCards: AEO_GEO_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to prepare their digital presence for AI-driven search and answer engine optimization.`,
      'Different industries have different customer questions, buying journeys, and search patterns. We consider these factors when developing AEO and GEO strategies, structuring content, and strengthening entity signals.',
      'From local service providers to established enterprises, we help businesses improve readiness for AI-powered discovery through structured content, semantic relevance, and clear brand information.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About AEO & GEO Services in ${L}`,
    faqs: [
      { _key: 'faq1', question: `How can AEO and GEO services help businesses in ${L}?`, answer: cfg.faq1Answer },
      { _key: 'faq2', question: 'How do we know if our business needs AEO or GEO services?', answer: 'If customers research, compare solutions, or ask questions before purchasing, AEO and GEO can help make your brand information easier to understand and potentially surface in AI-generated answers.' },
      { _key: 'faq3', question: 'How long does it take to see results from AEO and GEO optimization?', answer: 'There is no fixed timeline. Progress depends on your website, content quality, authority signals, competition, and how individual platforms crawl and select information. Visibility should be monitored over time.' },
      { _key: 'faq4', question: 'Do we still need traditional SEO along with AEO and GEO?', answer: 'Yes. Traditional SEO remains important for crawlability, indexation, rankings, and organic traffic. AEO and GEO extend the strategy to answer-led and generative search experiences.' },
      { _key: 'faq5', question: 'Which industries benefit the most from AEO and GEO services?', answer: 'Research-driven industries such as SaaS, healthcare, ecommerce, education, finance, and B2B services can benefit when customers need detailed information before choosing a provider.' },
      { _key: 'faq6', question: 'What makes High Horse different from other AEO and GEO agencies?', answer: 'High Horse combines SEO, AEO, and GEO with structured content, entity optimisation, semantic relevance, and AI-search visibility monitoring.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'aeo-geo-services-rajouri-garden-delhi',
    metaTitle: 'AEO & GEO Services in Rajouri Garden, Delhi | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Rajouri Garden, Delhi. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Businesses in Rajouri Garden serve customers who compare nearby providers, check reviews, and research services before making decisions. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We consider how customers describe their needs, the services you provide, and the areas you genuinely serve. Content should be locally relevant without relying on repetitive location keywords.',
    whyImportantParagraph: 'People may ask detailed questions about clinics, retailers, education providers, and professional services in and around Rajouri Garden. Clear service details, location context, expertise signals, and useful answers help search systems interpret your business.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'People may ask detailed questions about clinics, retailers, education providers, and professional services in and around Rajouri Garden. Clear service details, location context, expertise signals, and useful answers help search systems interpret your business.',
  },
  {
    location: 'Delhi',
    slug: 'aeo-geo-services-delhi',
    metaTitle: 'AEO & GEO Services in Delhi | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Delhi. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Delhi businesses operate in a competitive market where customers compare providers across neighbourhoods and use traditional search engines as well as AI-powered tools. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'Our strategy considers Delhi’s broad market and the different ways customers phrase service-related questions. We create useful, specific content rather than thin pages that repeat city keywords.',
    whyImportantParagraph: 'Customers across Delhi may compare several providers before making contact. Clear explanations of your services, audience, and expertise help search systems understand when your business may be relevant.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'Customers across Delhi may compare several providers before making contact. Clear explanations of your services, audience, and expertise help search systems understand when your business may be relevant.',
  },
  {
    location: 'Greater Noida',
    slug: 'aeo-geo-services-greater-noida',
    metaTitle: 'AEO & GEO Services in Greater Noida | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Greater Noida. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Greater Noida has a diverse business landscape spanning education, real estate, healthcare, professional services, retail, and emerging businesses. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We align content with your actual services, audiences, and Greater Noida service coverage, answering relevant customer questions and explaining your expertise.',
    whyImportantParagraph: 'People searching for services in Greater Noida may ask about facilities, expertise, processes, and suitability. AEO and GEO bring structure to the information that matters to prospective customers.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'People searching for services in Greater Noida may ask about facilities, expertise, processes, and suitability. AEO and GEO bring structure to the information that matters to prospective customers.',
  },
  {
    location: 'Ghaziabad',
    slug: 'aeo-geo-services-ghaziabad',
    metaTitle: 'AEO & GEO Services in Ghaziabad | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Ghaziabad. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Customers in Ghaziabad use online research to understand services, shortlist providers, and compare businesses before taking action. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We map relevant questions to your services and the locations you actually serve in Ghaziabad. Content focuses on useful explanations and clear service details—not repeated city mentions.',
    whyImportantParagraph: 'Visitors may want to know how a service works, who it suits, what makes a provider credible, and whether the business serves their area. AEO and GEO help organise these answers and strengthen brand context.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'Visitors may want to know how a service works, who it suits, what makes a provider credible, and whether the business serves their area. AEO and GEO help organise these answers and strengthen brand context.',
  },
  {
    location: 'Faridabad',
    slug: 'aeo-geo-services-faridabad',
    metaTitle: 'AEO & GEO Services in Faridabad | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Faridabad. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Faridabad businesses—from manufacturers and retailers to local service providers and professional firms—need clear online information to help customers evaluate their offerings. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We shape the strategy around your business category, audience needs, service coverage, and questions customers may ask in Faridabad.',
    whyImportantParagraph: 'Potential customers may search for a service, ask follow-up questions, or compare providers before contacting a business. Structured information helps search systems interpret your business more accurately.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'Potential customers may search for a service, ask follow-up questions, or compare providers before contacting a business. Structured information helps search systems interpret your business more accurately.',
  },
  {
    location: 'Gurugram',
    slug: 'aeo-geo-services-gurugram',
    metaTitle: 'AEO & GEO Services in Gurugram | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Gurugram. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Gurugram businesses compete in a digitally mature market where customers and decision-makers research solutions, compare expertise, and consult multiple sources. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We identify the audiences and business categories you serve in Gurugram, then organise content around their real information needs and your actual expertise.',
    whyImportantParagraph: 'Buyers may ask detailed questions about capabilities, experience, service models, technology, and pricing considerations before shortlisting a provider. Clear, authoritative content helps search systems understand those details.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'Buyers may ask detailed questions about capabilities, experience, service models, technology, and pricing considerations before shortlisting a provider. Clear, authoritative content helps search systems understand those details.',
  },
  {
    location: 'Noida',
    slug: 'aeo-geo-services-noida',
    metaTitle: 'AEO & GEO Services in Noida | AI Search Optimization – High Horse',
    metaDescription: 'Improve your brand’s readiness for AI-powered search with AEO and GEO services in Noida. High Horse helps structure content, strengthen entity signals, and optimise for modern search.',
    heroParagraph2: 'Noida’s business ecosystem includes technology companies, startups, education providers, healthcare organisations, professional services, and retailers. High Horse helps businesses prepare their digital presence for these changing search journeys.',
    whyLocalParagraph: 'We develop content around your actual audience, services, and Noida coverage, focusing on useful answers, specialist knowledge, and consistent brand information.',
    whyImportantParagraph: 'Customers may use conversational queries to understand a service, compare alternatives, or assess a company’s expertise. Clear explanations and consistent business information help search systems connect your brand with relevant questions.',
    choiceSubtext: 'High Horse combines established SEO practices with AEO and GEO frameworks designed for modern search discovery. We focus on building search systems designed for long-term visibility, while recognising that search platforms control their own results.',
    faq1Answer: 'Customers may use conversational queries to understand a service, compare alternatives, or assess a company’s expertise. Clear explanations and consistent business information help search systems connect your brand with relevant questions.',
  },
]

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  for (const cfg of pages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: cfg.slug },
    )

    const doc = buildPage(cfg)

    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${cfg.location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${cfg.location} (${created._id})`)
    }
  }

  console.log('\nDone! 7 AEO & GEO location pages seeded:')
  for (const cfg of pages) {
    console.log(`  /${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
