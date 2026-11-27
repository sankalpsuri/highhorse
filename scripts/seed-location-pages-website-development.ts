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

const WEBDEV_SERVICE_CARDS = [
  { title: 'Custom Website Development', description: 'We build customized websites tailored to business needs with flexibility, scalability and performance across devices and platforms.', svgPath: 'M7 8l-4 4 4 4 M17 8l4 4-4 4 M14 4l-4 16', featured: true },
  { title: 'Responsive Web Development', description: 'We create mobile-friendly websites adapting layouts across screen sizes for consistent experiences on phones, tablets and desktops.', svgPath: 'M2 5h14v10H2z M6 19h6 M18 8h4v11h-4z', featured: false },
  { title: 'eCommerce Website Development', description: 'We develop eCommerce websites with optimized product pages, smooth checkout flows and secure payment integrations.', svgPath: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01', featured: false },
  { title: 'CMS-Based Development', description: 'We build CMS-based websites making it easier to update content, manage pages and scale without unnecessary technical complexity.', svgPath: 'M4 4h16v16H4z M8 8h8 M8 12h6 M8 16h4', featured: false },
  { title: 'Website Speed Optimization', description: 'We improve website performance by working on loading speed, latency and responsiveness to support user experience and SEO.', svgPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8', featured: false },
  { title: 'Website Maintenance & Support', description: 'We provide ongoing maintenance, updates and technical support helping keep websites secure, functional and up to date.', svgPath: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l2.3-2.3a5 5 0 0 1-7-7l2.3 2.3z M3 21l9-9', featured: false },
  { title: 'Conversion-Focused Development Strategy', description: 'We plan website structure and functionality around user behaviour and business goals, making important actions easier to complete.', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5', featured: false },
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

const WHY_IMAGE_REF = 'image-6e9ce1fc479193f4eef915ce759d7aecc83f4313-1024x747-webp'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Website Development Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Website Development in ${L}`,
    heroHeadline: `Turn Your Website Into a Lead-Generating Machine for Your Business in ${L}`,
    heroHighlight: 'Lead-Generating Machine',
    heroParagraphs: [
      `Your website should do more than display information. It should help visitors understand your services, explore your offerings and take the next step. High Horse builds fast, responsive and conversion-focused websites for businesses serving ${L}, with attention to usability, performance and business goals.`,
      `Whether you are launching a new website or improving an existing one, we plan the structure and functionality around your business and the people you want to reach in ${L}.`,
    ],
    heroPoints: [
      'Fast, Responsive and Conversion-Focused Websites',
      'Built Around Usability, Performance and Business Goals',
      'Scalable Technical Foundation for Future Growth',
    ],
    heroCtaText: 'Book a Strategy Call',
    heroPhoneCtaText: 'Talk to Our Web Development Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why Website Development',
    whyHeading: `Reliable & Performance-Driven Web Development Company Serving ${L}`,
    whyParagraphs: [
      `High Horse develops websites for startups, growing businesses and established brands serving ${L}. We combine strategic planning, technical development and modern website practices to create digital platforms that are reliable, scalable and designed to support business growth.`,
      `From a simple business website to a more complex platform, our development approach considers how customers in ${L} use your website. We focus on responsive layouts, clear navigation, useful functionality and a technical foundation that can support future updates.`,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Development Process',
    processHeading: `How Our Developers Build High-Performance Websites for ${L}`,
    processSubtext: `Our website development process is focused on performance, scalability and a seamless experience for the audience your business wants to reach in ${L}.`,
    processSteps: [
      { _key: 'step0', title: `Understand Your Requirements in ${L}`, body: `We review your business goals, target audience and website requirements for the ${L} market. This creates a foundation for the scope, features and development priorities.` },
      { _key: 'step1', title: `Plan the Website Structure for Your ${L} Audience`, body: `We define site architecture, page hierarchy, user flows and technical requirements so visitors in ${L} can navigate the website and find relevant information.` },
      { _key: 'step2', title: `Design & Development Execution for ${L}`, body: `We combine interface design with clean coding practices to build a responsive website for your business in ${L}, with attention to speed, usability and functionality.` },
      { _key: 'step3', title: `Testing & Quality Assurance for Your ${L} Website`, body: 'We test the website across devices, browsers and user scenarios to identify errors, broken features and performance issues before launch.' },
      { _key: 'step4', title: `Launch & Optimize Your Website for ${L}`, body: `We deploy the website and can monitor and improve its performance after launch, supporting ongoing functionality, updates and future scalability for your business in ${L}.` },
    ],

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: `What Makes High Horse the Right Development Partner for Businesses in ${L}`,
    choiceSubtext: `Choosing a website development partner can affect the performance, maintainability and future growth of your online presence in ${L}. High Horse's stated approach includes:`,
    differentiators: [
      `Performance-First Development for ${L}: We align website development decisions with your business goals and user requirements.`,
      `Speed and Scalability: We build websites for businesses serving ${L} with attention to loading performance and future growth.`,
      `Clean, Structured Coding: We focus on maintainable code and a structured technical foundation for your ${L} website.`,
      'Attention to Project Timelines: We work towards agreed project timelines while maintaining technical precision.',
      `Transparent Communication: We keep communication clear throughout the website development project for your business in ${L}.`,
      `Conversion-Focused Websites: We consider how visitors in ${L} find information, navigate pages and complete enquiries or purchases.`,
    ],
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – website development growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – website development results in ${L}`,
      },
    ],

    servicesHeading: `What We Deliver as a Web Development Expert for ${L}`,
    servicesSubtext: `We build websites that are functional, responsive and planned around performance, scalability and conversions. Our website development services for businesses in ${L} include:`,
    serviceCards: WEBDEV_SERVICE_CARDS.map((c, i) => ({
      _key: `svc${i}`,
      title: `${c.title} in ${L}`,
      description: c.description.replace(/\.$/, ` for businesses in ${L}.`),
      svgPath: c.svgPath,
      featured: c.featured,
    })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse develops websites for different industries, with the structure and functionality shaped around business requirements and user expectations in ${L}.`,
      `Our experience across different sectors helps us understand unique website requirements, user expectations and conversion paths. We develop tailored website solutions that align with your audience, platform and business objectives.`,
      'From emerging startups to established enterprises, we help businesses create fast, responsive and scalable websites through strategic planning, technical development and performance-focused execution.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Website Development in ${L}`,
    faqs: [
      { _key: 'faq1', question: `What type of website is best for my business in ${L}?`, answer: `The right website depends on your goals in ${L}. A business website can establish credibility, an ecommerce website can support online sales, and a custom platform can support complex workflows. High Horse can help define a suitable approach based on your objectives and requirements.` },
      { _key: 'faq2', question: `What technologies does High Horse use for website development in ${L}?`, answer: `The main High Horse service page lists WordPress, Shopify, Magento, Wix, Webflow and custom-coded solutions, along with Analytics and Octopus Deploy in its technology section. The appropriate technology for a ${L} project depends on its scale, features, integrations and content requirements.` },
      { _key: 'faq3', question: `Does High Horse provide website maintenance and support for businesses in ${L}?`, answer: `Yes. Website maintenance and support are listed services on the main High Horse page. This includes ongoing maintenance, updates and technical support to help keep a website serving ${L} secure, functional and up to date.` },
      { _key: 'faq4', question: `How do I know if my website in ${L} needs redevelopment?`, answer: `Slow loading, low conversions, poor mobile experience, outdated design and frequent technical issues can indicate that a website serving ${L} needs improvement or redevelopment. A review of the current website can help identify the scope of work.` },
      { _key: 'faq5', question: `Can High Horse build an ecommerce website for a business serving ${L}?`, answer: `Yes. Ecommerce website development is listed as a service on the main High Horse page. It includes product pages, checkout flows and secure payment integrations. The project scope for a business serving ${L} depends on its catalogue, payment requirements and ecommerce operations.` },
      { _key: 'faq6', question: `Will my website work on mobile devices for visitors in ${L}?`, answer: `Responsive web development is one of the services listed on the main High Horse page. The aim is to make the website adapt across devices so visitors in ${L} can access and use it on mobile, tablet and desktop screens.` },
      { _key: 'faq7', question: `Can High Horse improve the loading speed of my existing website in ${L}?`, answer: `Website speed optimization is listed on the main service page. Work may include improving loading speed, reducing latency and enhancing responsiveness. The improvements possible for a website serving ${L} depend on its current platform, code, hosting and third-party integrations.` },
      { _key: 'faq8', question: `Does High Horse develop custom websites for businesses in ${L}?`, answer: `Yes. Custom website development is listed on the main High Horse page. A custom website for a ${L} business can be scoped around its specific functionality, design, integrations and scalability requirements.` },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'website-development-company-rajouri-garden-delhi',
    metaTitle: 'Website Development Company in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Rajouri Garden, Delhi. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Delhi',
    slug: 'website-development-company-delhi',
    metaTitle: 'Website Development Company in Delhi | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Delhi. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Greater Noida',
    slug: 'website-development-company-greater-noida',
    metaTitle: 'Website Development Company in Greater Noida | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Greater Noida. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Ghaziabad',
    slug: 'website-development-company-ghaziabad',
    metaTitle: 'Website Development Company in Ghaziabad | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Ghaziabad. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Faridabad',
    slug: 'website-development-company-faridabad',
    metaTitle: 'Website Development Company in Faridabad | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Faridabad. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Gurugram',
    slug: 'website-development-company-gurugram',
    metaTitle: 'Website Development Company in Gurugram | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Gurugram. Explore custom, ecommerce, CMS, responsive and website optimization services.',
  },
  {
    location: 'Noida',
    slug: 'website-development-company-noida',
    metaTitle: 'Website Development Company in Noida | High Horse',
    metaDescription: 'High Horse builds fast, responsive and conversion-focused websites for businesses in Noida. Explore custom, ecommerce, CMS, responsive and website optimization services.',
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

  console.log('\n7 Website Development location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
