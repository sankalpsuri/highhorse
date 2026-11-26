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

const SHARED_STEPS = [
  { title: 'Website SEO Audit', body: "We analyze your website's technical health, existing content, indexing, website structure, and current search performance to identify improvement opportunities." },
  { title: 'Keyword Research & Competitor Analysis', body: 'We identify relevant search terms, analyze competitor strategies, and discover keyword opportunities that align with your products, services, and target audience.' },
  { title: 'SEO Strategy & Planning', body: 'Based on our research, we create a customized SEO roadmap covering technical improvements, content optimization, local SEO, and authority building.' },
  { title: 'SEO Implementation', body: 'Our team works on on-page optimization, technical SEO, content development, internal linking, and relevant off-page SEO activities.' },
  { title: 'Monitoring & Reporting', body: 'We monitor keyword positions, organic traffic, website performance, and other SEO metrics to identify further opportunities and continuously refine the strategy.' },
]

const SHARED_SERVICE_CARDS = [
  { title: 'Technical SEO', description: 'Improve website speed, crawlability, indexing, mobile usability, structured data, and overall technical performance.', svgPath: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1', featured: true },
  { title: 'On-Page SEO', description: 'Optimize page titles, meta descriptions, headings, internal links, website content, and images to improve search relevance.', svgPath: 'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4', featured: false },
  { title: 'Off-Page SEO', description: 'Strengthen website authority through relevant link-building strategies, quality backlinks, and digital brand mentions.', svgPath: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', featured: false },
  { title: 'Local SEO', description: 'Improve your local search presence through Google Business Profile optimization, local keyword targeting, citation management, and location-based content.', svgPath: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', featured: false },
  { title: 'Ecommerce SEO', description: 'Optimize product pages, category pages, website architecture, and product-related search keywords to improve organic visibility.', svgPath: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01', featured: false },
  { title: 'Content SEO', description: 'Develop keyword-focused content, landing pages, and blog strategies that address search intent and provide value to your target audience.', svgPath: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4', featured: false },
  { title: 'AI Search Optimization', description: 'Optimize your website content for emerging AI-driven search experiences through AEO, GEO, and conversational search strategies.', svgPath: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z', featured: false },
]

const SHARED_DIFFERENTIATORS = [
  'Customized SEO strategies for different business requirements.',
  'Technical and content-focused optimization.',
  'Local SEO targeting for location-based searches.',
  'Search visibility strategies for Google and AI-powered platforms.',
  'Continuous monitoring and performance improvements.',
  'Focus on relevant organic traffic and lead-generation opportunities.',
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

function buildPage(location: string, slug: string) {
  const L = location

  return {
    _type: 'serviceLocationPage' as const,
    service: 'SEO Services',
    location: L,
    slug: { _type: 'slug', current: slug },
    seo: {
      _type: 'seo',
      metaTitle: `SEO Services in ${L} | High Horse`,
      metaDescription: `High Horse offers strategic, data-driven SEO services in ${L} to help businesses improve Google rankings, attract quality traffic, and generate more business enquiries.`,
    },

    // Hero
    heroEyebrow: `SEO Services in ${L}`,
    heroHeadline: `Grow Your Business with Result-Driven SEO Services in ${L}`,
    heroHighlight: 'Result-Driven',
    heroParagraphs: [
      `Looking to improve your Google rankings, attract quality website traffic, and generate more business enquiries? High Horse provides strategic SEO Services in ${L} to help businesses strengthen their online presence and reach potential customers.`,
      'From technical SEO and keyword research to local SEO and content optimization, we build strategies focused on your business goals and long-term organic growth.',
    ],
    heroPoints: [
      `Improve local search visibility in ${L}`,
      'Transparent reporting tied to enquiries and business outcomes',
      'A senior team directly involved in every account',
    ],
    heroCtaText: 'Get a Free SEO Audit',
    heroPhoneCtaText: 'Talk to Our SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    // Why High Horse
    whyEyebrow: 'Why High Horse',
    whyHeading: `Why is High Horse the Right SEO Agency in ${L} for Your Business Growth?`,
    whyParagraphs: [
      `Millions of searches happen on Google every day, and your potential customers are actively looking for products and services like yours. If your website isn't appearing in relevant search results, your competitors may be capturing those opportunities. At High Horse, we help businesses improve their search visibility through strategic, data-driven SEO services.`,
      `Using our SEO expertise, we optimize your website to reach the right audience, improve organic rankings, and attract qualified traffic. As an SEO agency serving ${L}, we focus on building your brand's online presence, strengthening search credibility, and creating sustainable opportunities for business growth.`,
    ],

    // Process
    processEyebrow: 'Our SEO Process',
    processHeading: 'Our Proven SEO Process for Sustainable Online Growth',
    processSubtext: "Successful SEO requires a structured approach, consistent optimization, and continuous performance monitoring. Our process focuses on identifying opportunities and improving your website's search performance.",
    processSteps: SHARED_STEPS.map((s, i) => ({
      _key: `step${i}`,
      ...s,
    })),

    // Right Choice
    choiceEyebrow: 'What Makes High Horse the Right Choice?',
    choiceHeading: 'More Than Rankings – We Focus on Real Business Growth',
    choiceSubtext: 'At High Horse, we believe SEO should contribute to meaningful business outcomes, not just higher keyword positions. We combine strategic planning, creative execution, and technical expertise to help businesses build a stronger digital presence.',
    differentiators: SHARED_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        alt: 'FECH Moving & Cleaning Google Search Console results',
        campaignType: 'Local SEO',
        metricLabel: 'Organic Leads',
        metricValue: '5× in 12 months',
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        alt: 'Hioki Google Search Console results',
        campaignType: 'SEO',
        metricLabel: 'Keyword Rankings',
        metricValue: '3× in 12 months',
      },
    ],

    // Services
    servicesHeading: 'Comprehensive SEO Solutions to Strengthen Your Online Presence',
    servicesSubtext: 'Every business has different search requirements. Our SEO solutions cover multiple aspects of website optimization to improve search visibility, attract relevant visitors, and support sustainable growth.',
    serviceCards: SHARED_SERVICE_CARDS.map((c, i) => ({
      _key: `svc${i}`,
      ...c,
    })),

    // Industries
    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Specialized SEO Solutions for Every Industry',
    industriesParagraphs: [
      `High Horse, a results-driven SEO agency in ${L}, works with businesses across diverse industries to improve their search visibility, attract relevant audiences, and achieve measurable online growth.`,
      'Our experience across different industries helps us understand unique market challenges, customer search behaviour, and competitive landscapes. We develop tailored SEO strategies that align with your industry, target audience, and business objectives.',
      'From startups to established enterprises, we help businesses strengthen their online presence through industry-focused SEO strategies, content optimization, and performance-driven search campaigns.',
    ],
    industries: SHARED_INDUSTRIES,

    // FAQ
    faqHeading: `Frequently Asked Questions About SEO Services in ${L}`,
    faqs: [
      { _key: 'faq1', question: `1. How can SEO services help businesses in ${L}?`, answer: 'SEO helps businesses improve their visibility in search results when potential customers look for relevant products or services. It can increase organic traffic, strengthen online presence, and create opportunities to generate qualified leads.' },
      { _key: 'faq2', question: '2. How long does it take to see results from SEO?', answer: 'SEO timelines depend on website condition, industry competition, keyword difficulty, and optimization requirements. Some improvements may appear within a few months, while sustainable organic growth generally requires consistent SEO efforts.' },
      { _key: 'faq3', question: `3. What SEO services does High Horse provide in ${L}?`, answer: 'High Horse offers technical SEO, on-page SEO, off-page SEO, local SEO, ecommerce SEO, content optimization, keyword research, and AI search optimization.' },
      { _key: 'faq4', question: '4. Why should I hire an SEO agency instead of doing SEO myself?', answer: 'An SEO agency brings specialized expertise in technical optimization, keyword research, content strategy, competitor analysis, and performance tracking. This helps businesses implement a structured strategy while focusing on their core operations.' },
      { _key: 'faq5', question: `5. How much do SEO services cost in ${L}?`, answer: 'SEO pricing depends on your website size, competition, target keywords, business objectives, and required optimization activities. Contact High Horse to discuss your requirements and receive a customized SEO proposal.' },
      { _key: 'faq6', question: `6. Does High Horse provide local SEO services in ${L}?`, answer: 'Yes. Our local SEO strategies include location-based keyword research, Google Business Profile optimization, local content development, and other activities designed to improve local search visibility.' },
    ],
  }
}

async function main() {
  const pages = [
    { location: 'Rajouri Garden', slug: 'seo-services-in-rajouri-garden' },
    { location: 'Delhi', slug: 'seo-services-in-delhi' },
  ]

  for (const { location, slug } of pages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug },
    )

    const doc = buildPage(location, slug)

    if (existing) {
      const { _type, slug: slugField, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${location} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${location} (${created._id})`)
    }
  }

  console.log('\nDone! Pages seeded:')
  console.log('  /seo-services-in-rajouri-garden')
  console.log('  /seo-services-in-delhi')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
