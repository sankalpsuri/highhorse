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

const CM_PROCESS_STEPS = [
  { title: 'Content Audit & Market Research', body: 'We review your website, existing content, competitors, and search trends to identify gaps and opportunities.' },
  { title: 'Keyword & Topic Strategy', body: 'We identify relevant search terms, audience questions, and content topics that align with customer intent and business priorities.' },
  { title: 'Content Creation', body: 'We produce clear, useful, and search-focused content that communicates your expertise and helps readers.' },
  { title: 'Content Distribution', body: 'We identify suitable channels for sharing content, which may include search, social platforms, and email newsletters.' },
  { title: 'Performance Tracking', body: 'We monitor relevant measures such as organic traffic, engagement, and conversions to understand how content is performing.' },
  { title: 'Continuous Optimization', body: 'We update and refine content based on performance insights, changing search behaviour, and audience needs.' },
]

const CM_SERVICE_CARDS = [
  { title: 'SEO Content Writing', description: 'Create search-focused articles and landing pages that address relevant queries, improve topical relevance, and attract qualified organic traffic.', svgPath: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4', featured: true },
  { title: 'Blog & Article Development', description: 'Publish informative articles that answer audience questions, explain industry topics, and help build brand authority.', svgPath: 'M5 3h14v18H5z M8 7h8 M8 11h8 M8 15h5', featured: false },
  { title: 'Website Content Creation', description: 'Develop clear, conversion-focused website copy that communicates your value proposition and helps visitors understand your products or services.', svgPath: 'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4', featured: false },
  { title: 'Visual & Interactive Content', description: 'Use infographics and creative content assets to explain information, make complex ideas easier to understand, and encourage engagement.', svgPath: 'M3 3h18v18H3z M3 15l5-5 4 4 6-6', featured: false },
  { title: 'Social Media Content', description: 'Create platform-appropriate content that communicates your brand message and supports audience engagement across social channels.', svgPath: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18.5 14.8c1.6.9 2.7 2.6 3 5.2', featured: false },
  { title: 'Email & Newsletter Content', description: 'Develop useful email content that nurtures leads, shares updates, and maintains relationships with your audience.', svgPath: 'M3 6h18v12H3z M3 7l9 6 9-6', featured: false },
  { title: 'Video Content Marketing', description: 'Use story-led video content to explain ideas, showcase offerings, and communicate with audiences in an engaging format.', svgPath: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M10 9l5 3-5 3z', featured: false },
  { title: 'Ecommerce Content', description: 'Optimize product descriptions and category content to communicate product value and support search visibility and purchase decisions.', svgPath: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01', featured: false },
  { title: 'Landing Page Content', description: 'Write focused landing page copy that explains an offer, addresses visitor needs, and encourages a relevant action.', svgPath: 'M3 4h18v16H3z M3 8h18 M7 12h10 M7 15h6 M16 12v4h-2', featured: false },
  { title: 'AEO / GEO Content', description: 'Structure useful content so search engines and AI answer platforms can better understand and reference relevant information. Visibility or citations cannot be guaranteed.', svgPath: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z', featured: false },
  { title: 'Content Optimization', description: 'Improve existing content for clarity, usefulness, search intent, readability, and performance.', svgPath: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1', featured: false },
]

const CM_DIFFERENTIATORS = [
  'Build strategic content systems around business goals.',
  'Create search-led content based on audience needs.',
  'Align content with search intent and customer journeys.',
  'Track traffic, engagement, and conversion indicators.',
  'Create content designed to deliver useful business outcomes.',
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
const WHY_IMAGE_REF = 'image-e0584312d42aae43d3a3033508494f3ca69544d7-2115x1491-jpg'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  whyParagraph: string
  faq1Question: string
  faq1Answer: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Content Marketing Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    // Hero
    heroEyebrow: `Content Marketing Services in ${L}`,
    heroHeadline: `Content Marketing That Attracts, Engages & Converts in ${L}`,
    heroHighlight: 'Attracts, Engages & Converts',
    heroParagraphs: [
      `Looking for content that does more than fill your website? High Horse helps businesses in ${L} create strategic content that attracts the right audience, improves search visibility, builds brand trust, and turns website visitors into meaningful business enquiries.`,
      'From SEO content writing and blog development to website copy, landing pages, and content optimization, we build content around your audience, search intent, and business goals.',
    ],
    heroPoints: [
      'Content Built Around Your Audience',
      'Search-Focused Content Strategy',
      'Content That Supports Leads and Conversions',
    ],
    heroCtaText: 'Get a Free Content Audit',
    heroPhoneCtaText: 'Talk to Our Content Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    // Why High Horse
    whyEyebrow: 'Why High Horse',
    whyHeading: `Work With a Content Marketing Agency That Understands Your Business`,
    whyParagraphs: [
      cfg.whyParagraph,
      `At High Horse, we help businesses in ${L} plan and create content around audience needs, search intent, and business goals. From website pages and SEO articles to landing pages and campaign content, we focus on making every piece useful, discoverable, and aligned with the next step you want customers to take.`,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    // Process
    processEyebrow: 'Our Content Marketing Process',
    processHeading: 'Our Process for Delivering Effective Content Marketing',
    processSubtext: 'Our proven process combines research, strategy, optimization, and continuous tracking to improve content performance, drive traffic, and maximize long-term growth.',
    processSteps: CM_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    // Right Choice
    choiceEyebrow: 'More Than Writing',
    choiceHeading: 'We Create Content People Actually Engage With',
    choiceSubtext: 'Anyone can write words for a website, but effective content needs to capture attention, answer questions, and help readers understand what to do next. High Horse combines strategic writing, creative thinking, SEO insights, and audience research to create content experiences that serve a clear purpose.',
    differentiators: CM_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – content marketing growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Industrial Materials Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – content marketing results in ${L}`,
      },
    ],

    // Services
    servicesHeading: 'Content Marketing Services Designed to Drive Traffic',
    servicesSubtext: 'Every business has different content requirements. Our content marketing solutions cover multiple aspects of content strategy to improve search visibility, attract relevant visitors, and support sustainable growth.',
    serviceCards: CM_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    // Industries
    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to improve their content strategy, attract relevant audiences, and achieve measurable online growth.`,
      'Our experience across different industries helps us understand unique market challenges, customer search behaviour, and competitive landscapes. We develop tailored content strategies that align with your industry, target audience, and business objectives.',
      'From startups to established enterprises, we help businesses strengthen their online presence through industry-focused content strategies, SEO content optimization, and performance-driven content campaigns.',
    ],
    industries: SHARED_INDUSTRIES,

    // FAQ
    faqHeading: `Frequently Asked Questions About Content Marketing Services in ${L}`,
    faqs: [
      { _key: 'faq1', question: cfg.faq1Question, answer: cfg.faq1Answer },
      { _key: 'faq2', question: 'What content marketing services does High Horse provide?', answer: 'High Horse provides SEO content writing, blog and article development, website content creation, visual and interactive content, social media content, email and newsletter content, video content, ecommerce content, landing page content, AEO/GEO content, and content optimization.' },
      { _key: 'faq3', question: 'How do you decide what content my business needs?', answer: 'We review your business goals, audience, search demand, competitors, and existing website content. These insights help us prioritize topics and formats that are relevant to your customers and objectives.' },
      { _key: 'faq4', question: 'Can content marketing improve my website\'s SEO?', answer: 'Useful, well-structured content can support SEO by addressing relevant search intent, building topical coverage, and helping visitors find clear answers. Results also depend on technical SEO, competition, website quality, and other factors.' },
      { _key: 'faq5', question: 'How long does content marketing take to show results?', answer: 'The timeline varies based on your website\'s current visibility, competition, publishing frequency, content quality, and distribution. Content marketing is generally an ongoing effort rather than a one-time activity.' },
      { _key: 'faq6', question: 'Can you optimize the content already on my website?', answer: 'Yes. Existing pages and articles can be reviewed for search intent, clarity, structure, relevance, and conversion opportunities. We prioritize updates based on the content audit.' },
      { _key: 'faq7', question: 'How do you measure content marketing performance?', answer: 'Depending on the goal, we can monitor organic traffic, search visibility, engagement, enquiries, conversions, and other relevant performance indicators.' },
      { _key: 'faq8', question: 'Do you create content for AI search and generative results?', answer: 'Yes. We can structure content to make its topics, entities, and answers clearer for search engines and AI answer platforms. However, placement or citations in AI-generated answers cannot be guaranteed.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden',
    slug: 'content-marketing-rajouri-garden-delhi',
    metaTitle: 'Content Marketing Agency in Rajouri Garden | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Rajouri Garden. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Rajouri Garden has a mix of retail businesses, professional services, local brands, and growing companies. Reaching customers online takes more than publishing occasional blogs; businesses need useful content that answers customer questions and supports decisions.',
    faq1Question: 'How can content marketing help businesses in Rajouri Garden?',
    faq1Answer: 'Content marketing can help local businesses answer customer questions, improve visibility for relevant searches, explain their services, and build trust before a potential customer makes an enquiry.',
  },
  {
    location: 'Delhi',
    slug: 'content-marketing-delhi',
    metaTitle: 'Content Marketing Agency in Delhi | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Delhi. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Delhi businesses compete across a wide range of sectors, from retail and professional services to healthcare, education, ecommerce, and B2B. Their content needs to reach different audiences while keeping the brand message clear and consistent.',
    faq1Question: 'Why should businesses in Delhi invest in content marketing?',
    faq1Answer: 'A well-planned content strategy helps businesses in Delhi become more discoverable, explain their products or services, answer audience questions, and support customers as they compare options.',
  },
  {
    location: 'Greater Noida',
    slug: 'content-marketing-greater-noida',
    metaTitle: 'Content Marketing Agency in Greater Noida | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Greater Noida. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Greater Noida includes businesses across education, real estate, manufacturing, technology, retail, and professional services. Each sector has different customer questions and buying journeys, making relevant and well-organised content important.',
    faq1Question: 'How can content marketing support businesses in Greater Noida?',
    faq1Answer: 'Content marketing can help businesses explain complex offerings, answer industry-specific questions, improve search visibility, and build confidence with potential customers researching their options.',
  },
  {
    location: 'Ghaziabad',
    slug: 'content-marketing-ghaziabad',
    metaTitle: 'Content Marketing Agency in Ghaziabad | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Ghaziabad. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Businesses in Ghaziabad serve customers across manufacturing, retail, healthcare, education, real estate, and local services. Content that reflects what customers want to know can help businesses communicate their expertise and stand out in relevant searches.',
    faq1Question: 'What type of content should a business in Ghaziabad publish?',
    faq1Answer: 'The right content depends on the business and its audience. It may include service pages, product or category descriptions, educational articles, FAQs, case studies, and landing pages that address customer questions and decision points.',
  },
  {
    location: 'Faridabad',
    slug: 'content-marketing-faridabad',
    metaTitle: 'Content Marketing Agency in Faridabad | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Faridabad. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Faridabad businesses operate in sectors such as manufacturing, industrial services, healthcare, education, retail, and real estate. Clear, useful content can help explain products and services, answer buyer questions, and support both local and wider customer reach.',
    faq1Question: 'Can content marketing help manufacturing businesses in Faridabad?',
    faq1Answer: 'Yes. Useful content such as product information, application pages, technical explainers, industry articles, and FAQs can help manufacturing businesses communicate capabilities and support buyers researching suppliers.',
  },
  {
    location: 'Gurugram',
    slug: 'content-marketing-gurugram',
    metaTitle: 'Content Marketing Agency in Gurugram | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Gurugram. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Gurugram has a competitive business environment spanning technology, startups, corporate services, real estate, ecommerce, and B2B companies. Content needs to communicate expertise, address informed audiences, and support decisions across longer customer journeys.',
    faq1Question: 'How does content marketing support B2B companies in Gurugram?',
    faq1Answer: 'B2B content can explain solutions, demonstrate expertise, answer technical and commercial questions, and support decision-makers as they research and compare providers.',
  },
  {
    location: 'Noida',
    slug: 'content-marketing-noida',
    metaTitle: 'Content Marketing Agency in Noida | High Horse',
    metaDescription: 'Grow your brand with content marketing services in Noida. Create SEO-focused content that attracts audiences, builds trust, and supports business growth with High Horse.',
    whyParagraph: 'Noida businesses span technology, IT, ecommerce, education, manufacturing, professional services, and emerging brands. A planned content approach helps these businesses address specific audience needs and communicate their value across digital channels.',
    faq1Question: 'Can content marketing help technology and IT companies in Noida?',
    faq1Answer: 'Yes. Technology and IT companies can use service pages, solution explainers, technical articles, comparison content, case studies, and FAQs to communicate expertise and help potential clients evaluate their services.',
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

  console.log('\nDone! 7 Content Marketing location pages seeded:')
  for (const cfg of pages) {
    console.log(`  /${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
