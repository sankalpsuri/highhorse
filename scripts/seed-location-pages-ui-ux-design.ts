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

const UIUX_SERVICE_CARDS = [
  { title: 'User Research & Behavior Analysis', description: 'We study user behaviour, preferences and pain points relevant to your audience, then use those findings to shape clearer digital experiences and improve engagement.', svgPath: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.6-3.4 3.3-5.5 6.5-5.5 M15.5 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M21 21l-3.4-3.4', featured: true },
  { title: 'Wireframing & Prototyping', description: 'We create wireframes and interactive prototypes for websites and apps, helping map user journeys and review usability before development begins.', svgPath: 'M3 4h18v16H3z M3 9h18 M9 9v11 M12 13h6 M12 16h4', featured: false },
  { title: 'Mobile App UI/UX Design', description: 'We design Android and iOS app interfaces focusing on intuitive navigation, usability and consistent experiences across devices.', svgPath: 'M7 2h10v20H7z M11 18h2', featured: false },
  { title: 'Dashboard & SaaS Interface Design', description: 'We simplify complex data into clear dashboards and SaaS interfaces, improving usability, accessibility and decision-making.', svgPath: 'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z', featured: false },
  { title: 'UX Audit & Optimization', description: 'We review existing websites and apps, identify usability issues and optimise journeys to improve engagement and conversion opportunities.', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8 M8 10.5l2 2 3.5-3.5', featured: false },
  { title: 'Conversion-Focused Design Strategy', description: 'We align the digital experience with business goals, designing clear paths that help users take meaningful actions.', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5', featured: false },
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

const WHY_IMAGE_REF = 'image-a98ded84e28b68c9874e255e0c25e16c77c353ed-2000x1333-jpg'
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
    service: 'UI/UX Design Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `UI/UX Design in ${L}`,
    heroHeadline: `Design That Makes Your Users Stay, Trust Your Brand, and Take Action in ${L}`,
    heroHighlight: 'Take Action',
    heroParagraphs: [
      `If your website or app is not converting, the issue may not be traffic alone—it may be the experience. High Horse designs UI/UX experiences for businesses serving ${L}, helping users understand information, navigate pages and take meaningful actions. Good design is more than appearance: it creates clarity, comfort and confidence.`,
      `For businesses in ${L}, a website or app should make it easy for the right audience to understand what is offered and what to do next. We focus on user journeys, clear layouts and interfaces that work across devices.`,
    ],
    heroPoints: [
      'Design for Clarity, Comfort and Confidence',
      'Improve Navigation and User Journeys',
      'Create Consistent Experiences Across Devices',
    ],
    heroCtaText: 'Book a Strategy Call',
    heroPhoneCtaText: 'Talk to Our UI/UX Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why UI/UX Design',
    whyHeading: `Creative & User-Friendly UI/UX Design Agency Serving ${L}`,
    whyParagraphs: [
      `High Horse designs digital experiences for startups, growing businesses and established brands serving ${L}. Our approach combines research, strategy and creativity to create interfaces that are clean, intuitive and aligned with business goals.`,
      `Whether your audience in ${L} uses a website, ecommerce store, dashboard or mobile app, we consider how each interaction works—from the first screen to the action a user needs to complete. The aim is to make the experience feel straightforward and consistent.`,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our UI/UX Process',
    processHeading: `What Our Creative Experts Do to Provide UI/UX Services in ${L}`,
    processSubtext: `Our process is designed to understand the users of your website or app in ${L}, identify friction and create more intuitive digital experiences.`,
    processSteps: [
      { _key: 'step0', title: `Understand Your Users in ${L}`, body: `We research the needs, behaviour and expectations of the audience your business wants to reach in ${L}. This helps us understand what users need from your website, app or platform.` },
      { _key: 'step1', title: `Define the Experience Strategy for ${L}`, body: `We map user journeys and identify gaps or friction points that may prevent users in ${L} from finding information or completing important actions.` },
      { _key: 'step2', title: `Wireframe and Prototype for Your ${L} Audience`, body: 'We create structured wireframes and prototypes to review page layouts, navigation and functionality before final design execution.' },
      { _key: 'step3', title: `Design with Purpose for Businesses in ${L}`, body: `We design clean, intuitive interfaces that help users in ${L} understand the content, navigate the platform and take meaningful actions.` },
      { _key: 'step4', title: `Test and Optimize the Experience for ${L}`, body: `We review designs, gather feedback and refine usability, consistency and user flows to improve the experience for the intended audience in ${L}.` },
    ],

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: `Why Businesses in ${L} Choose High Horse for UI/UX Design`,
    choiceSubtext: `Choosing a UI/UX partner affects how users experience your brand and complete tasks. High Horse brings together strategy, design clarity and user understanding for businesses serving ${L}.`,
    differentiators: [
      `Strategy-First Approach for ${L}: Design decisions are planned around user needs and business goals, not appearance alone.`,
      `User-Behaviour-Led Design for ${L}: We consider how the intended audience interacts with the website or app and where improvements may reduce friction.`,
      `Clean and Scalable Interfaces for ${L} Businesses: We create consistent experiences that can adapt across platforms and devices.`,
      'Focused Project Delivery: We work towards agreed project timelines while maintaining attention to design details.',
      `Clear Communication During ${L} UI/UX Projects: We collaborate with clients and keep design decisions aligned throughout the process.`,
      `Business-Aligned Design Solutions: We connect interface decisions with the outcomes your business wants to support in ${L}.`,
    ],
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – UI/UX design growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – UI/UX design results in ${L}`,
      },
    ],

    servicesHeading: `What High Horse Delivers as a UI/UX Design Expert for ${L}`,
    servicesSubtext: `We focus on digital experiences that are visually clear and strategically designed for usability and meaningful actions. For businesses serving ${L}, our UI/UX services include:`,
    serviceCards: UIUX_SERVICE_CARDS.map((c, i) => ({
      _key: `svc${i}`,
      title: `${c.title} in ${L}`,
      description: c.description.replace(/\.$/, ` for businesses serving ${L}.`),
      svgPath: c.svgPath,
      featured: c.featured,
    })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse designs tailored digital experiences for different industries. The following examples describe how UI/UX design can support businesses operating in or serving ${L}.`,
      `Our experience across different sectors helps us understand unique user behaviour, interface requirements and conversion paths. We develop tailored UI/UX strategies that align with your audience, platform and business objectives.`,
      'From emerging startups to established enterprises, we help businesses create digital experiences that are clear, intuitive and aligned with business goals through research, strategy and user-focused design.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About UI/UX Design in ${L}`,
    faqs: [
      { _key: 'faq1', question: `Why should my business in ${L} invest in professional UI/UX design?`, answer: `Professional UI/UX design can help your customers in ${L} understand your services, navigate your website and complete actions with less confusion. The right improvements depend on your current website, audience behaviour and business goals.` },
      { _key: 'faq2', question: `Can High Horse redesign an existing website for a business in ${L}?`, answer: `Yes. High Horse’s service includes UX audits and optimisation, which can help identify usability issues in an existing website serving ${L}. The recommended scope depends on the current design, platform and problems identified during review.` },
      { _key: 'faq3', question: `Does High Horse provide mobile app UI/UX design for businesses in ${L}?`, answer: `The main service page lists mobile app UI/UX design for Android and iOS. This can support businesses in ${L} that need intuitive app interfaces and consistent experiences across mobile devices.` },
      { _key: 'faq4', question: `Can UI/UX design improve conversions for a website targeting customers in ${L}?`, answer: `A clearer user journey, better navigation and more usable forms can reduce friction for visitors from ${L}. Conversion outcomes also depend on traffic quality, offer, pricing, trust signals and other business factors; design alone cannot guarantee a particular result.` },
      { _key: 'faq5', question: `Does High Horse create wireframes and prototypes for projects in ${L}?`, answer: `Yes. Wireframing and prototyping are listed services on the main High Horse page. They help visualise layouts, user journeys and functionality before final design execution for a project serving ${L}.` },
      { _key: 'faq6', question: `Which industries in ${L} can benefit from UI/UX design?`, answer: `The main service page lists eCommerce and retail, healthcare and medical, real estate, education and EdTech, SaaS and technology, logistics and supply chain, and finance and consulting. Businesses in these sectors serving ${L} may benefit from interfaces tailored to their users and workflows.` },
      { _key: 'faq7', question: `How does High Horse approach a UI/UX project for a business in ${L}?`, answer: `The published process has five stages: understand users, define the experience strategy, wireframe and prototype, design with purpose, and test and optimise. The specific work for a business in ${L} depends on its audience, platform and project requirements.` },
      { _key: 'faq8', question: `Does High Horse have a physical UI/UX design office in ${L}?`, answer: `The main service page lists a Delhi address. Do not assume a physical office in ${L} unless High Horse confirms one. The page should describe service availability accurately and should not imply a local office without evidence.` },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'ui-ux-design-agency-rajouri-garden-delhi',
    metaTitle: 'UI/UX Design Agency in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Rajouri Garden, Delhi. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Delhi',
    slug: 'ui-ux-design-agency-delhi',
    metaTitle: 'UI/UX Design Agency in Delhi | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Delhi. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Greater Noida',
    slug: 'ui-ux-design-agency-greater-noida',
    metaTitle: 'UI/UX Design Agency in Greater Noida | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Greater Noida. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Ghaziabad',
    slug: 'ui-ux-design-agency-ghaziabad',
    metaTitle: 'UI/UX Design Agency in Ghaziabad | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Ghaziabad. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Faridabad',
    slug: 'ui-ux-design-agency-faridabad',
    metaTitle: 'UI/UX Design Agency in Faridabad | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Faridabad. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Gurugram',
    slug: 'ui-ux-design-agency-gurugram',
    metaTitle: 'UI/UX Design Agency in Gurugram | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Gurugram. Improve navigation, usability and user journeys.',
  },
  {
    location: 'Noida',
    slug: 'ui-ux-design-agency-noida',
    metaTitle: 'UI/UX Design Agency in Noida | High Horse',
    metaDescription: 'High Horse designs user-friendly, conversion-focused websites, apps and digital experiences for businesses in Noida. Improve navigation, usability and user journeys.',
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

  console.log('\n7 UI/UX Design location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
