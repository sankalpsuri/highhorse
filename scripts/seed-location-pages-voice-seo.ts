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

const VOICE_PROCESS_STEPS = [
  { title: 'Conversational Content Structure', body: 'Create natural-language content that reflects how people speak and ask questions. Clear headings and direct responses help readers and search systems understand each page.' },
  { title: 'Question-Based Content Strategy', body: 'Research the questions customers ask about your products, services, and industry. Organize useful answers around relevant questions and search intent.' },
  { title: 'Featured Snippet Optimization', body: 'Structure concise, informative answers in formats that may be eligible for featured snippets and other direct-answer search features. Selection is controlled by search platforms and cannot be guaranteed.' },
  { title: 'Local SEO Signals', body: 'Improve the accuracy and consistency of business information, develop relevant location content, and strengthen local search signals for queries related to nearby services.' },
  { title: 'Mobile Optimization', body: 'Review mobile usability, page speed, and accessibility so visitors can use your website easily after discovering it through a voice-enabled device.' },
  { title: 'Structured Data Markup', body: 'Implement relevant structured data accurately to help search engines interpret page content and business information. Structured data does not guarantee rich results or voice placement.' },
]

const VOICE_SERVICE_CARDS = [
  { title: 'Conversational Content Structure', description: 'Content written in a natural language format aligned with how users speak.', svgPath: 'M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5', featured: true },
  { title: 'Question-Based Content Strategy', description: 'Optimising pages around common questions customers ask.', svgPath: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7 M12 17h.01', featured: false },
  { title: 'Featured Snippet Optimization', description: 'Structuring answers in formats search engines prefer for voice responses.', svgPath: 'M4 4h16v16H4z M4 9h16 M8 13h8 M8 16.5h5', featured: false },
  { title: 'Local SEO Signals', description: 'Improving local visibility for voice searches related to nearby services.', svgPath: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', featured: false },
  { title: 'Mobile Optimization', description: 'Ensuring fast-loading, mobile-friendly pages that voice search users can easily access.', svgPath: 'M7 3h10v18H7z M11 18h2', featured: false },
  { title: 'Structured Data Markup', description: 'Helping search engines interpret your website content accurately.', svgPath: 'M8 4l-5 8 5 8 M16 4l5 8-5 8 M13.5 5l-3 14', featured: false },
]

const VOICE_DIFFERENTIATORS = [
  'Better alignment with conversational search queries.',
  'Clearer answers to common customer questions.',
  'Stronger local relevance for location-based searches.',
  'Improved content structure for search interpretation.',
  'A more accessible mobile experience.',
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

const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'
const WHY_IMAGE_REF = 'image-b87eeacd44f9157fed1d687b768817184a302be5-2115x1491-jpg'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  whyLocalParagraph: string
  section4Paragraph: string
  faq1Question: string
  faq1Answer: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Voice SEO Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    // Hero
    heroEyebrow: `Voice SEO Services in ${L}`,
    heroHeadline: `Be the Answer When Customers Use Voice Search in ${L}`,
    heroHighlight: 'Be the Answer',
    heroParagraphs: [
      `Voice search is changing how people discover businesses, services, and information. Instead of typing short keywords, users ask complete questions through voice assistants and smart devices. High Horse helps businesses in ${L} optimize their digital presence for conversational and voice-driven search queries.`,
      'From question-based content and structured answers to mobile optimization and local SEO signals, we help make your website information easier for search systems to interpret and relevant to the questions your customers ask.',
    ],
    heroPoints: [
      'Conversational Search Optimization',
      'Question-Based Content Strategy',
      'Local Search Signals',
    ],
    heroCtaText: 'Request a Pitch Deck',
    heroPhoneCtaText: 'Talk to Our SEO Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    // Why High Horse
    whyEyebrow: 'Understanding Voice Search',
    whyHeading: 'What Is Voice SEO and Why Does It Matter?',
    whyParagraphs: [
      'Voice SEO is the process of optimizing your website and content so it can be discovered through voice-based search queries. Unlike many typed searches, voice queries are often longer, conversational, and framed as questions.',
      'Voice assistants and search systems need to interpret the meaning behind these queries and identify useful information. Clear content, direct answers, relevant local details, and technically accessible pages can help search systems understand what your business offers.',
      cfg.whyLocalParagraph,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    // Process
    processEyebrow: 'Key Components',
    processHeading: 'A Complete Approach to Voice Search Optimization',
    processSubtext: 'Effective voice search optimization requires multiple elements working together. High Horse\'s Voice SEO approach includes:',
    processSteps: VOICE_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    // Right Choice
    choiceEyebrow: 'Voice SEO Benefits',
    choiceHeading: 'Make Your Business Easier to Discover Through Spoken Queries',
    choiceSubtext: cfg.section4Paragraph,
    differentiators: VOICE_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – voice SEO growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Industrial Materials Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – voice SEO results in ${L}`,
      },
    ],

    // Services
    servicesHeading: 'Key Components of Voice SEO',
    servicesSubtext: 'Effective voice search optimization requires multiple elements working together. Each component strengthens how search systems interpret your content and business information.',
    serviceCards: VOICE_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    // Industries
    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to prepare their digital presence for conversational and voice-driven search queries.`,
      'Different industries have different customer questions, buying journeys, and search patterns. We consider these factors when developing voice SEO strategies, structuring content, and optimizing local search signals.',
      'From local service providers to established enterprises, we help businesses strengthen their voice search readiness through question-based content, structured answers, and relevant local optimization.',
    ],
    industries: SHARED_INDUSTRIES,

    // FAQ
    faqHeading: `Frequently Asked Questions About Voice SEO in ${L}`,
    faqs: [
      { _key: 'faq1', question: cfg.faq1Question, answer: cfg.faq1Answer },
      { _key: 'faq2', question: 'How long does it take to see results from Voice SEO?', answer: 'Voice SEO is an extension of organic search optimization. Timelines depend on your website\'s current SEO foundation, content quality, competition, and the changes required. Some improvements may be implemented quickly, but visibility in voice-driven results is not guaranteed and may take sustained optimization.' },
      { _key: 'faq3', question: 'Can Voice SEO improve local search visibility?', answer: 'Voice SEO can support local discovery when business information is accurate, location-relevant content is useful, and the website is technically accessible. Local search performance also depends on competition, query context, and the search platform.' },
      { _key: 'faq4', question: 'What does High Horse do differently in Voice SEO?', answer: 'High Horse combines conversational keyword research, structured content frameworks, featured snippet optimization, and local SEO signals. We focus on making information clear and relevant to the questions your customers ask.' },
      { _key: 'faq5', question: 'Does Voice SEO replace traditional SEO?', answer: 'No. Voice SEO builds on traditional SEO foundations, including helpful content, technical accessibility, mobile usability, and accurate business information. It should complement your wider SEO strategy.' },
      { _key: 'faq6', question: 'Can High Horse guarantee that my business will appear in voice assistant answers?', answer: 'No agency can guarantee selection by voice assistants or search platforms. High Horse can improve the quality and structure of your website content and relevant search signals, but final selection is controlled by the platforms.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden',
    slug: 'voice-search-seo-rajouri-garden-delhi',
    metaTitle: 'Voice SEO Services in Rajouri Garden | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Rajouri Garden. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'People may use voice assistants to find nearby shops, clinics, restaurants, home services, and other local businesses.',
    section4Paragraph: 'High Horse helps businesses in Rajouri Garden prepare for conversational and location-based searches. We review spoken-style questions, structure content around clear answers, and strengthen relevant local and technical signals.',
    faq1Question: 'How can Voice SEO help a business in Rajouri Garden?',
    faq1Answer: 'It can make website content and local information more relevant to spoken searches about services, opening hours, directions, and nearby options.',
  },
  {
    location: 'Delhi',
    slug: 'voice-search-seo-delhi',
    metaTitle: 'Voice SEO Services in Delhi | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Delhi. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'In Delhi, people may ask voice assistants for service recommendations, business information, product details, directions, and quick answers. Businesses need content that reflects natural language and clearly addresses customer questions.',
    section4Paragraph: 'High Horse helps businesses in Delhi align website content and local search signals with conversational behaviour. We research question-based queries, improve answer structure, review mobile experience, and help search engines interpret business information.',
    faq1Question: 'Why should businesses in Delhi consider Voice SEO?',
    faq1Answer: 'Voice SEO helps businesses prepare content for spoken, conversational questions. It can support discovery when people ask for services, business details, or product information.',
  },
  {
    location: 'Greater Noida',
    slug: 'voice-search-seo-greater-noida',
    metaTitle: 'Voice SEO Services in Greater Noida | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Greater Noida. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'Customers in Greater Noida may use voice search to ask about education, real estate, healthcare, retail, restaurants, and nearby providers. These searches are often complete questions rather than short keyword phrases.',
    section4Paragraph: 'High Horse helps businesses in Greater Noida make digital information more suitable for conversational queries. We focus on question-led content, concise answers, local search signals, mobile usability, and structured data where appropriate.',
    faq1Question: 'Which businesses in Greater Noida can benefit from Voice SEO?',
    faq1Answer: 'Businesses that answer customer questions or serve a defined local area may benefit, including healthcare providers, education businesses, real estate companies, retail stores, restaurants, and service providers.',
  },
  {
    location: 'Ghaziabad',
    slug: 'voice-search-seo-ghaziabad',
    metaTitle: 'Voice SEO Services in Ghaziabad | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Ghaziabad. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'People may use voice assistants in Ghaziabad to find nearby businesses, check service information, ask product questions, or get directions. Clear answers and consistent local information help search systems interpret business relevance.',
    section4Paragraph: 'High Horse helps businesses in Ghaziabad prepare for voice-driven discovery through conversational keyword research, question-based content, structured answers, mobile optimization, and local SEO signals.',
    faq1Question: 'What is Voice SEO and how does it work for Ghaziabad businesses?',
    faq1Answer: 'Voice SEO improves website content and business information for spoken, conversational searches. It focuses on natural-language questions, clear answers, local relevance, and technical accessibility.',
  },
  {
    location: 'Faridabad',
    slug: 'voice-search-seo-faridabad',
    metaTitle: 'Voice SEO Services in Faridabad | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Faridabad. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'Customers in Faridabad may speak searches when looking for local services, industrial suppliers, healthcare providers, shops, restaurants, or business information. Spoken queries often sound like everyday conversation.',
    section4Paragraph: 'High Horse helps businesses in Faridabad structure content around the way customers ask questions. Our approach includes conversational query research, concise answer formats, local SEO signals, mobile experience checks, and structured data where suitable.',
    faq1Question: 'Can Voice SEO help service businesses in Faridabad?',
    faq1Answer: 'It can support discovery when customers use spoken queries to find nearby providers, ask about services, or check business information. Local relevance and accurate details matter.',
  },
  {
    location: 'Gurugram',
    slug: 'voice-search-seo-gurugram',
    metaTitle: 'Voice SEO Services in Gurugram | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Gurugram. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'In Gurugram\'s competitive business environment, customers and professionals may use voice assistants to find services, compare solutions, locate businesses, and ask detailed questions.',
    section4Paragraph: 'High Horse helps businesses in Gurugram prepare for conversational search through question-based keyword research, answer-focused content, structured data, mobile optimization, and relevant local signals.',
    faq1Question: 'Can Voice SEO help B2B businesses in Gurugram?',
    faq1Answer: 'It can help B2B companies make service details, technical explanations, and answers to buyer questions easier to discover through conversational searches.',
  },
  {
    location: 'Noida',
    slug: 'voice-search-seo-noida',
    metaTitle: 'Voice SEO Services in Noida | High Horse',
    metaDescription: 'Improve your visibility in conversational searches with Voice SEO services in Noida. Optimize content, local signals, and mobile experience with High Horse.',
    whyLocalParagraph: 'People in Noida may use voice search to find technology services, education providers, healthcare, restaurants, retail stores, and other local businesses. They often phrase searches as natural questions.',
    section4Paragraph: 'High Horse helps businesses in Noida adapt website content for conversational search behaviour. We review question-based queries, organize content into clear answers, improve mobile usability, and strengthen relevant local and structured-data signals.',
    faq1Question: 'Can Voice SEO help technology and IT companies in Noida?',
    faq1Answer: 'Yes, where prospective customers use spoken queries to research services, compare solutions, or ask technical questions. Clear service descriptions and structured answers can support discovery.',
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

  console.log('\nDone! 7 Voice SEO location pages seeded:')
  for (const cfg of pages) {
    console.log(`  /${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
