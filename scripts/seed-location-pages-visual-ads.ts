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

const VISUAL_PROCESS_STEPS = [
  { title: 'Understand Your Brand & Audience', body: 'We analyze your business, audience behaviour, and goals.' },
  { title: 'Create High-Impact Visuals', body: 'Design creatives that align with your message and stand out.' },
  { title: 'Launch Targeted Campaigns', body: 'Run structured campaigns aimed at the right audience segments.' },
  { title: 'Optimize for Better Results', body: 'Continuously improve creatives, targeting, and performance.' },
]

const VISUAL_SERVICE_CARDS = [
  { title: 'Display Ads', description: 'Banner ads placed across relevant websites and apps to increase brand visibility, reach new audiences, and reinforce your online presence.', svgPath: 'M3 4h18v12H3z M7 20h10 M12 16v4 M7 8h6 M7 11h4', featured: true },
  { title: 'Meta Ads', description: 'Image and video ads designed for platforms like Instagram and Facebook to engage audiences, build interest, and drive targeted traffic.', svgPath: 'M3 15.5C3 10 5.5 6 8.3 6c3.6 0 5.2 12 9 12 2 0 3.7-2.2 3.7-5.5S19.5 6 17.2 6c-3.6 0-5.2 12-9 12C5 18 3 17.2 3 15.5z', featured: false },
  { title: 'LinkedIn Ads', description: 'Target decision-makers and professionals with B2B campaigns to generate leads, build authority, and drive business conversations.', svgPath: 'M4 4h16v16H4z M8 10v6 M8 7.5v.01 M12 16v-6 M12 12.5c0-1.5 1-2.5 2.2-2.5S16 11 16 12.5V16', featured: false },
  { title: 'YouTube Ads', description: 'Engage audiences through video ads that increase brand awareness, capture attention, and communicate your message through visual storytelling.', svgPath: 'M3 7.5C3 6 4 5 5.5 5h13C20 5 21 6 21 7.5v9c0 1.5-1 2.5-2.5 2.5h-13C4 19 3 18 3 16.5z M10 9l5 3-5 3z', featured: false },
  { title: 'Video Ads', description: 'Use video campaigns to capture attention, communicate your brand story, and encourage engagement across digital platforms.', svgPath: 'M3 6h13v12H3z M16 10l5-3v10l-5-3', featured: false },
  { title: 'Carousel Ads', description: 'Showcase multiple products, services, or features in a single ad format, encouraging users to explore your offerings.', svgPath: 'M7 5h10v14H7z M3 7v10 M21 7v10', featured: false },
  { title: 'Remarketing Ads', description: 'Reconnect with users who previously interacted with your brand, reminding them of your services and guiding them back to take action.', svgPath: 'M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4', featured: false },
  { title: 'Responsive Display Ads', description: 'Use adaptable creative assets that adjust to eligible placements and formats across the Google Display Network.', svgPath: 'M2 5h14v10H2z M6 19h6 M18 9h4v11h-4z', featured: false },
]

const VISUAL_DIFFERENTIATORS = [
  'Develop visually compelling ad creatives aligned with your brand identity.',
  'Reach the right users based on behaviour, interests, and demographics.',
  'Customize creatives and campaigns for each advertising platform.',
  'Test multiple creatives to identify top-performing visuals.',
  'Track engagement, conversions, and campaign efficiency clearly.',
  'Experienced experts manage campaigns focused on visual performance.',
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

const WHY_IMAGE_REF = 'image-642669ca1622cd9e9fe599447ad7a73554ba0277-2250x1803-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroParagraph2: string
  ctaClosing: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Visual Advertising Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Visual Advertising in ${L}`,
    heroHeadline: `Transform Your Visual Ads Into A Recognizable Brand Identity in ${L}`,
    heroHighlight: 'Recognizable Brand Identity',
    heroParagraphs: [
      'At High Horse, we help brands run strategic visual advertising campaigns that increase brand visibility, capture audience attention, and turn impressions into meaningful engagement and conversions.',
      cfg.heroParagraph2,
    ],
    heroPoints: [
      'Be Seen Across High-Traffic Digital Platforms',
      'Reach the Right Audience With Engaging Creatives',
      'Turn Views Into Measurable Business Results',
    ],
    heroCtaText: 'Book a Strategy Call',
    heroPhoneCtaText: 'Talk to Our Visual Ads Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why Visual Advertising',
    whyHeading: `Seen by Many, Chosen by None? Let's Fix Your Ads in ${L}`,
    whyParagraphs: [
      'Visual ads are one of the ways to build brand recognition and influence buying decisions. Instead of relying only on text, these ads use images, videos, and creative designs to communicate your message instantly.',
      'However, running high-performing visual campaigns requires more than attractive designs. Audience targeting, creative strategy, and continuous testing are essential for success. Our visual advertising strategies focus on helping you capture attention, engage the right audience, and drive measurable business results.',
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Visual Ads Process',
    processHeading: 'How We Turn Your Campaigns Into Performance Machines',
    processSubtext: 'Our process focuses on creative strategy, audience targeting, and continuous improvement to drive better results.',
    processSteps: VISUAL_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'High Horse Delivers Data-Driven Visual Advertising Designed for Growth',
    choiceSubtext: cfg.ctaClosing,
    differentiators: VISUAL_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – visual advertising growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – visual advertising results in ${L}`,
      },
    ],

    servicesHeading: 'Choose the Right Visual Ad Format for Your Brand',
    servicesSubtext: 'Different visual ad formats help you connect with your audience and grow across platforms effectively.',
    serviceCards: VISUAL_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to improve their visual advertising strategy, build brand visibility, and achieve measurable engagement and growth.`,
      'Our experience across different sectors helps us understand unique audience behaviour, creative requirements, and platform preferences. We develop tailored visual campaigns that align with your brand, target audience, and business objectives.',
      'From emerging startups to established enterprises, we help businesses strengthen their visual advertising presence through creative strategy, audience targeting, and performance-focused campaign management.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Visual Advertising in ${L}`,
    faqs: [
      { _key: 'faq1', question: 'Will visual ads actually help me get more customers?', answer: 'Visual ads can help attract attention, build trust, and influence buying decisions through engaging images and videos. Customer acquisition depends on the offer, audience, creative quality, landing-page experience, and campaign optimisation.' },
      { _key: 'faq2', question: 'Where will my ads appear?', answer: 'Depending on campaign setup, platform eligibility, and targeting, ads can appear across placements such as the Google Display Network, Instagram, Facebook, and YouTube.' },
      { _key: 'faq3', question: 'Why do creatives matter so much?', answer: 'People often decide quickly whether to pay attention to an ad. Clear, relevant visuals help communicate your message, make your brand recognisable, and encourage engagement.' },
      { _key: 'faq4', question: 'Is visual advertising right for my business?', answer: 'Visual advertising can support businesses seeking visibility, engagement, and brand growth. The right format and campaign objective depend on your audience, product or service, and marketing goals.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'visual-advertising-rajouri-garden-delhi',
    metaTitle: 'Visual Advertising Services in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Rajouri Garden, Delhi. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: 'Businesses in Rajouri Garden can use visual advertising to build recognition among local audiences and stay visible while people browse websites, apps, and social platforms. Strong image and video creatives can introduce your brand, explain your offering, and encourage potential customers to learn more.',
    ctaClosing: 'Campaigns can be planned around your real service area, audience interests, and the platforms your customers use. We align creative messaging with local relevance without implying that every impression will come from someone nearby.',
  },
  {
    location: 'Delhi',
    slug: 'visual-advertising-delhi',
    metaTitle: 'Visual Advertising Services in Delhi | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Delhi. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: "Delhi's broad and competitive market gives brands opportunities to reach audiences across multiple digital channels. Visual advertising can help businesses build awareness, communicate their value, and remain recognisable as potential customers research options.",
    ctaClosing: 'We consider your audience segments, business goals, service coverage, and platform mix across Delhi. Creative formats and messaging are adapted to the audience and placement rather than using one generic ad everywhere.',
  },
  {
    location: 'Greater Noida',
    slug: 'visual-advertising-greater-noida',
    metaTitle: 'Visual Advertising Services in Greater Noida | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Greater Noida. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: 'Businesses in Greater Noida can use visual advertising to introduce products and services to relevant audiences across display, social, and video platforms. Well-planned creatives can help build familiarity before a customer is ready to enquire or purchase.',
    ctaClosing: 'We shape audience targeting around your business category, service coverage, and customer interests in Greater Noida. Creative messages are developed to explain your offer clearly and support awareness, engagement, or lead-generation goals.',
  },
  {
    location: 'Ghaziabad',
    slug: 'visual-advertising-ghaziabad',
    metaTitle: 'Visual Advertising Services in Ghaziabad | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Ghaziabad. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: 'Visual advertising can help Ghaziabad businesses reach audiences as they browse websites, apps, and social platforms. Image and video campaigns can build brand recognition, highlight key offerings, and encourage people to explore your business.',
    ctaClosing: 'We consider your actual service areas, audience behaviour, and campaign objectives. Platform selection, creative format, and message are matched to the audience you want to reach in Ghaziabad.',
  },
  {
    location: 'Faridabad',
    slug: 'visual-advertising-faridabad',
    metaTitle: 'Visual Advertising Services in Faridabad | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Faridabad. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: 'Retailers, manufacturers, professional firms, and service businesses in Faridabad can use visual advertising to build brand awareness and introduce their products or services to relevant audiences online.',
    ctaClosing: 'We plan creative and audience strategies around your business goals and the areas you serve. Campaigns can focus on awareness, engagement, website traffic, or conversions depending on the offer and measurement setup.',
  },
  {
    location: 'Gurugram',
    slug: 'visual-advertising-gurugram',
    metaTitle: 'Visual Advertising Services in Gurugram | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Gurugram. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: "In Gurugram's competitive business environment, visual advertising can help brands capture attention, communicate expertise, and build familiarity across digital channels. Display, social, and video formats offer different ways to connect with consumer and professional audiences.",
    ctaClosing: 'We consider B2B and consumer audiences, platform behaviour, creative requirements, and the action you want people to take. Campaigns are structured around your goals and the locations you genuinely serve.',
  },
  {
    location: 'Noida',
    slug: 'visual-advertising-noida',
    metaTitle: 'Visual Advertising Services in Noida | High Horse',
    metaDescription: 'Build brand visibility with visual advertising services in Noida. High Horse creates and manages display, social, and video ad campaigns to reach relevant audiences and drive engagement.',
    heroParagraph2: 'Technology, education, healthcare, retail, and professional service businesses in Noida can use visual advertising to build recognition and engage relevant audiences across digital platforms.',
    ctaClosing: 'We develop creative and targeting plans around your audience, business category, and actual service coverage in Noida. Each platform\'s format and audience behaviour inform how the message is presented.',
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

  console.log('\n7 Visual Advertising location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
