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

const SHOPPING_PROCESS_STEPS = [
  { title: 'Understanding Your Business', body: 'Analyse your ecommerce model, product catalogue, audience, competitors, margins, and campaign objectives.' },
  { title: 'Product and Search Strategy Development', body: 'Review product data, category structure, titles, attributes, and search intent. Identify opportunities to improve feed quality and campaign organisation.' },
  { title: 'Campaign Launch', body: 'Set up eligible shopping campaigns, budgets, product segmentation, conversion measurement, and bidding strategies.' },
  { title: 'Continuous Optimization', body: 'Monitor product performance, search insights, feed diagnostics, conversions, and return on ad spend. Refine campaigns using available data.' },
]

const SHOPPING_SERVICE_CARDS = [
  { title: 'Standard Shopping Ads', description: 'Promote individual products with images, prices, and store details in eligible search and shopping placements.', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7', featured: true },
  { title: 'Performance Max Shopping Campaigns', description: "Use Google's automated campaign type to promote products across eligible Google inventory, potentially including Search, Display, YouTube, and other placements.", svgPath: 'M13 3L5 13h6l-1 8 8-10h-6z', featured: false },
  { title: 'Local Inventory Ads', description: 'Promote products available in nearby physical stores, where the business and inventory feed meet platform requirements.', svgPath: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', featured: false },
  { title: 'Remarketing Shopping Ads', description: 'Reconnect with shoppers who previously viewed products or interacted with your store, using eligible audience and campaign features.', svgPath: 'M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4', featured: false },
  { title: 'Product Category Campaigns', description: 'Organise promotion around selected product categories to focus budgets on relevant parts of your catalogue.', svgPath: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z', featured: false },
]

const SHOPPING_DIFFERENTIATORS = [
  'Optimize product feeds for better search relevance and ad matching.',
  'Smart bidding aligned with ecommerce conversion goals and purchase value.',
  'Campaign structure focused on high-intent shopping searches.',
  'Continuous optimization of product performance and ad spend.',
  'Transparent tracking of clicks, conversions, and revenue.',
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

const WHY_IMAGE_REF = 'image-79cf7aebecbf3f2f00bc21e77a7a347c328ae9c6-2115x1491-jpg'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroParagraph2: string
  whyClosing: string
  ctaParagraph: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Shopping Ads Management Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Shopping Ads Management in ${L}`,
    heroHeadline: `Shopping Ads Agency That Understands Ecommerce Growth in ${L}`,
    heroHighlight: 'Ecommerce Growth',
    heroParagraphs: [
      'At High Horse, we help ecommerce brands run strategic shopping ad campaigns that increase product visibility, attract ready-to-buy customers, and turn search demand into sales.',
      cfg.heroParagraph2,
    ],
    heroPoints: [
      'Showcase Products in Search & Shopping Results',
      'Reach High-Intent Shoppers Ready to Buy',
      'Optimize for Sales & Return on Ad Spend',
    ],
    heroCtaText: 'Talk to a Shopping Ads Expert',
    heroPhoneCtaText: 'Talk to Our Shopping Ads Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get a Shopping Ads Strategy',

    whyEyebrow: 'Why Shopping Ads',
    whyHeading: `Why Shopping Ads Matter for Ecommerce Businesses in ${L}`,
    whyParagraphs: [
      'Shopping ads display product images, titles, prices, and store details, helping shoppers compare options before visiting a website. Effective campaigns require more than uploading a product feed: campaign structure, product data quality, product selection, and bidding strategies all matter.',
      cfg.whyClosing,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Shopping Ads Process',
    processHeading: 'A Structured Process Designed to Maximize Campaign Performance',
    processSubtext: 'Our structured process combines catalogue analysis, feed optimization, smart campaign setup, and continuous performance tracking to maximize product visibility and ecommerce sales growth.',
    processSteps: SHOPPING_PROCESS_STEPS.map((s, i) => ({ _key: `step${i}`, ...s })),

    choiceEyebrow: 'What You Gain',
    choiceHeading: 'What You Gain When High Horse Runs Your Shopping Ads',
    choiceSubtext: cfg.ctaParagraph,
    differentiators: SHOPPING_DIFFERENTIATORS,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – shopping ads growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – shopping ads results in ${L}`,
      },
    ],

    servicesHeading: 'Our Shopping Advertising Formats Designed to Promote Your Products',
    servicesSubtext: 'Every ecommerce business has different product and campaign requirements. Our shopping advertising solutions cover multiple campaign formats to improve product visibility, attract qualified shoppers, and support sales growth.',
    serviceCards: SHOPPING_SERVICE_CARDS.map((c, i) => ({ _key: `svc${i}`, ...c })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with ecommerce businesses across diverse industries in ${L} to improve their shopping ads strategy, attract qualified shoppers, and achieve measurable product sales growth.`,
      'Our experience across different ecommerce sectors helps us understand unique product categories, customer shopping behaviour, and competitive landscapes. We develop tailored shopping campaigns that align with your products, target audience, and business objectives.',
      'From emerging D2C brands to established ecommerce enterprises, we help businesses strengthen their product advertising through data-driven campaign management, feed optimization, and performance-focused strategies.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Shopping Ads Management in ${L}`,
    faqs: [
      { _key: 'faq1', question: 'How do Shopping Ads generate more sales compared to search ads?', answer: 'Shopping ads show product images, prices, and details directly in search results, helping users compare options and make purchase decisions.' },
      { _key: 'faq2', question: 'What is the ideal budget to start Shopping Ads for an ecommerce store?', answer: 'The ideal budget depends on your product category and competition. Set a testing budget after reviewing margins, average order value, click costs, and sales goals.' },
      { _key: 'faq3', question: 'What is product feed optimization and why is it important?', answer: 'It refines product data sent to platforms such as Google Merchant Center, including titles, descriptions, images, pricing, attributes, and category mappings. Better data can improve relevance but does not guarantee placement or sales.' },
      { _key: 'faq4', question: 'Do Shopping Ads work for all ecommerce industries?', answer: 'Shopping ads are generally suited to product-based businesses where users search, compare products, and purchase online. Suitability depends on product eligibility, margins, competition, and catalogue quality.' },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'shopping-ads-management-rajouri-garden-delhi',
    metaTitle: 'Shopping Ads Management in Rajouri Garden, Delhi | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Rajouri Garden, Delhi. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Retailers and ecommerce brands serving Rajouri Garden can use Shopping Ads to show products to shoppers actively looking to buy. Product images, titles, prices, and store details help people assess an item before visiting the website.',
    whyClosing: 'Plan around your catalogue, delivery areas, and whether you also have a physical store serving Rajouri Garden. Keep availability, pricing, and product feed details accurate.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Rajouri Garden, Delhi.',
  },
  {
    location: 'Delhi',
    slug: 'shopping-ads-management-delhi',
    metaTitle: 'Shopping Ads Management in Delhi | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Delhi. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: "Delhi's large retail market gives ecommerce brands opportunities to reach shoppers searching for specific products and comparing options. Shopping Ads can present images, titles, prices, and store details in shopping experiences.",
    whyClosing: 'Consider product categories, delivery coverage, customer demand, and competition across the areas your business can reliably serve.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Delhi.',
  },
  {
    location: 'Greater Noida',
    slug: 'shopping-ads-management-greater-noida',
    metaTitle: 'Shopping Ads Management in Greater Noida | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Greater Noida. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Ecommerce businesses serving Greater Noida can showcase products to people with active purchase intent. Product-led ads make it easier for shoppers to compare details before clicking through.',
    whyClosing: 'Consider delivery coverage, availability, category demand, and audiences in Greater Noida. Local inventory opportunities may be assessed where eligible.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Greater Noida.',
  },
  {
    location: 'Ghaziabad',
    slug: 'shopping-ads-management-ghaziabad',
    metaTitle: 'Shopping Ads Management in Ghaziabad | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Ghaziabad. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Shopping Ads can help ecommerce brands serving Ghaziabad put product images, prices, and key details in front of people searching for items to purchase.',
    whyClosing: 'Campaign planning considers your catalogue, delivery areas, stock availability, and relevant searches. Accurate product data helps align listings with shopper intent.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Ghaziabad.',
  },
  {
    location: 'Faridabad',
    slug: 'shopping-ads-management-faridabad',
    metaTitle: 'Shopping Ads Management in Faridabad | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Faridabad. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Retailers and ecommerce brands serving Faridabad can promote their product catalogues to shoppers actively researching and comparing items online.',
    whyClosing: 'Build campaigns around your catalogue, delivery coverage, inventory, and product categories. Local inventory promotion may be considered where eligible.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Faridabad.',
  },
  {
    location: 'Gurugram',
    slug: 'shopping-ads-management-gurugram',
    metaTitle: 'Shopping Ads Management in Gurugram | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Gurugram. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Shopping Ads can help ecommerce brands targeting Gurugram reach shoppers comparing products and preparing to purchase. Images, pricing, and store information give users an at-a-glance view.',
    whyClosing: 'Consider product category competition, catalogue structure, delivery coverage, and purchase behaviour. Feed quality and campaign segmentation help focus spend.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Gurugram.',
  },
  {
    location: 'Noida',
    slug: 'shopping-ads-management-noida',
    metaTitle: 'Shopping Ads Management in Noida | Ecommerce Ads Agency – High Horse',
    metaDescription: 'Promote your ecommerce products with Shopping Ads management in Noida. High Horse optimizes product feeds and campaigns to attract shoppers and support online sales.',
    heroParagraph2: 'Online retailers and ecommerce brands serving Noida can showcase products to high-intent shoppers. Product-led placements help users compare images, titles, and prices before visiting the website.',
    whyClosing: 'Plan around your product range, inventory, delivery coverage, and customer demand in Noida.',
    ctaParagraph: 'Promote your catalogue, attract qualified traffic, and support online sales growth. We consider your product range, market, customer demand, and delivery coverage when building campaigns for Noida.',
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

  console.log('\n7 Shopping Ads Management location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
