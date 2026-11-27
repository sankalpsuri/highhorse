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

const MARKETPLACE_SERVICE_CARDS = [
  { title: 'Product Listing Optimization', description: 'We optimize product titles, descriptions, bullet points and backend keywords, improving clarity and helping products become more discoverable for relevant searches.', svgPath: 'M4 4h16v16H4z M8 8h8 M8 12h6 M8 16h4', featured: true },
  { title: 'Keyword Research & Search Optimization', description: 'We research relevant search terms, category language and competitor positioning, helping listings target queries that match buyer intent.', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8', featured: false },
  { title: 'Product Image & Visual Optimization', description: 'We improve product images and visual content, making listings more engaging, informative and useful for shoppers comparing similar products.', svgPath: 'M3 5h18v14H3z M3 15l5-5 4 4 6-6', featured: false },
  { title: 'Pricing & Competitor Analysis', description: 'We review competitor listings and pricing within relevant product categories, helping sellers understand their market position.', svgPath: 'M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', featured: false },
  { title: 'Conversion Rate Optimization (CRO)', description: 'We improve product content, layout and messaging, aiming to reduce buyer confusion and make product value easier to understand.', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5', featured: false },
  { title: 'Review & Rating Strategy', description: 'We guide compliant strategies for managing product reviews and ratings, helping businesses build credibility without manipulating feedback.', svgPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', featured: false },
  { title: 'Storefront & Brand Optimization', description: 'We organize marketplace storefront layouts and brand content, creating a more consistent and professional shopping experience.', svgPath: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10', featured: false },
  { title: 'Performance Tracking & Continuous Improvement', description: 'We monitor listing performance, review available marketplace data and refine content and optimization priorities over time.', svgPath: 'M3 3v18h18 M7 16l4-5 4 3 5-7', featured: false },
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

const WHY_IMAGE_REF = 'image-65fae461fbd355217c6002c57dc6a346ba765cf9-1024x690-webp'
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
    service: 'Marketplace Optimization',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Marketplace Optimization in ${L}`,
    heroHeadline: `If Your Marketplace Listings Aren’t Selling, Something May Be Missing — Let’s Fix It for Your ${L} Business`,
    heroHighlight: "Let’s Fix It",
    heroParagraphs: [
      `If your products are not converting, the issue may be listing optimization. High Horse helps businesses in ${L} improve product listings, search visibility, product presentation and conversion opportunities across supported ecommerce marketplaces.`,
      `Your products need more than a live listing. Shoppers should be able to find the product, understand its features and decide whether it meets their needs. For sellers in ${L}, we focus on keyword relevance, clear product content, useful images and a consistent storefront experience.`,
    ],
    heroPoints: [
      'Improve Product Listing Visibility and Discoverability',
      'Optimize Content, Images and Keywords for Conversions',
      'Monitor Performance and Refine Listings Over Time',
    ],
    heroCtaText: 'Book a Strategy Call',
    heroPhoneCtaText: 'Talk to Our Marketplace Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why Marketplace Optimization',
    whyHeading: `Boost Your Online Store’s Visibility and Sales with High Horse in ${L}`,
    whyParagraphs: [
      `Being present on a marketplace is only the first step. Your products also need to appear for relevant searches, earn clicks and communicate value clearly. High Horse helps ecommerce sellers in ${L} improve marketplace listings through keyword research, product content optimization and visual improvements.`,
      `We also consider the broader storefront experience. For a brand based in ${L}, consistent product information and a professional storefront can help shoppers understand the range and build confidence. Marketplace visibility and sales depend on multiple factors, including competition, pricing, reviews, product availability, fulfilment and marketplace algorithms; optimization cannot guarantee a particular ranking or sales result.`,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Optimization Process',
    processHeading: `How We Optimize Marketplace Listings for Better Performance in ${L}`,
    processSubtext: `Our process focuses on improving product visibility, making listings more informative and helping sellers in ${L} monitor performance over time.`,
    processSteps: [
      { _key: 'step0', title: `Understand Your Product and Market in ${L}`, body: `We review your products, target buyers, category and competitors to identify listing gaps and opportunities relevant to your ecommerce business in ${L}.` },
      { _key: 'step1', title: `Plan Keyword and Search Strategy for Your ${L} Product Listings`, body: 'We research relevant search terms and marketplace trends to help your products target appropriate buyer queries. Keyword selection depends on product relevance, marketplace data and category competition.' },
      { _key: 'step2', title: `Optimize Listing Content for Your ${L} Store`, body: 'We improve product titles, descriptions, bullet points and backend keywords where supported by the marketplace, with a focus on clarity, accuracy and discoverability.' },
      { _key: 'step3', title: `Improve Product Visuals and Conversion Experience for ${L} Sellers`, body: 'We refine product images, creatives and content structure to communicate product details clearly and help shoppers evaluate listings.' },
      { _key: 'step4', title: `Monitor, Test and Scale Marketplace Performance for Your ${L} Business`, body: 'We review available listing data, test improvements and refine optimization priorities based on changes in impressions, clicks, conversions and marketplace requirements.' },
    ],

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: `What Makes High Horse the Right Marketplace Optimization Partner for Businesses in ${L}`,
    choiceSubtext: `Choosing a marketplace optimization partner can affect how clearly your products are presented and how effectively listing improvements are managed. High Horse’s stated approach includes:`,
    differentiators: [
      `Optimization-First Approach for ${L}: Align listing work with your product, marketplace and sales objectives.`,
      'Visibility and Ranking Focus: Improve listing relevance and quality while recognizing that marketplace rankings are controlled by platform algorithms.',
      `Data-Driven Keyword and Content Strategy: Use relevant search terms and product information for listings managed by businesses in ${L}.`,
      'Attention to Listing Quality: Maintain accurate product details and consistent content across the catalogue.',
      'Transparent Communication: Share updates and available performance insights with your team.',
      'Continuous Improvement: Review listing performance and prioritize changes that may support clicks, conversions and marketplace sales.',
    ],
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – marketplace optimization growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – marketplace optimization results in ${L}`,
      },
    ],

    servicesHeading: `What We Do to Optimize Marketplace Performance for Businesses in ${L}`,
    servicesSubtext: `High Horse works on the key parts of marketplace listings and storefronts to improve product discoverability, presentation and conversion opportunities for sellers in ${L}.`,
    serviceCards: MARKETPLACE_SERVICE_CARDS.map((c, i) => ({
      _key: `svc${i}`,
      title: `${c.title} for Businesses in ${L}`,
      description: c.description.replace(/\.$/, ` for sellers in ${L}.`),
      svgPath: c.svgPath,
      featured: c.featured,
    })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse’s marketplace optimization services cover multiple ecommerce categories. The listing approach for a business in ${L} should reflect the products, buyer questions and marketplace rules within its category.`,
      `Our experience across different product categories helps us understand unique buyer behaviour, listing requirements and marketplace policies. We develop tailored optimization strategies that align with your products, competition and business objectives.`,
      'From new marketplace sellers to established brands, we help ecommerce businesses improve product visibility, listing quality and conversion opportunities through keyword research, content optimization and performance monitoring.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Marketplace Optimization in ${L}`,
    faqs: [
      { _key: 'faq1', question: `Why are my marketplace listings not generating sales for my ${L} business?`, answer: `Low sales despite traffic may point to pricing, weak product images, incomplete bullet points, limited reviews or product information that does not answer buyer questions. Low traffic may indicate a search visibility issue, such as missing relevant keywords or incomplete category attributes. For a seller in ${L}, a listing audit can help identify which issues are affecting the products.` },
      { _key: 'faq2', question: `How long does marketplace listing optimization take to show results for sellers in ${L}?`, answer: `The High Horse source page says initial improvements in search visibility and click-through rates may appear within the first few weeks after optimized listings go live. Conversion changes can take longer to stabilize. The timeline for a seller in ${L} depends on the marketplace, category competition, listing condition, product history and other factors; results are not guaranteed.` },
      { _key: 'faq3', question: `What are backend keywords in marketplace listings for ${L} sellers?`, answer: `Backend keywords are search terms added to supported marketplace listing fields that are not normally displayed to shoppers. They can help a product listing from a ${L} seller become relevant to alternate spellings, synonyms and related searches. The rules and character limits vary by marketplace, so keywords should follow each platform’s guidelines.` },
      { _key: 'faq4', question: `How do I know if my marketplace listings in ${L} need optimization?`, answer: `Common signs include declining impressions or click-through rates, low search visibility, high product-page traffic with few purchases, incomplete attributes or unclear descriptions. If similar products consistently appear ahead of yours, a listing audit can help a seller in ${L} identify content and positioning gaps.` },
      { _key: 'faq5', question: `Which marketplaces can High Horse optimize for businesses in ${L}?`, answer: `The High Horse source page lists Amazon, Blinkit, AJIO, eBay, Etsy, Flipkart and Meesho. The right platform for a business in ${L} depends on its products, seller eligibility, category requirements and target customers. Confirm current platform coverage and scope with High Horse before starting.` },
      { _key: 'faq6', question: `Can marketplace optimization help a new ecommerce brand in ${L}?`, answer: `It can help a new brand in ${L} prepare clearer product listings, research relevant keywords, improve product images and structure its storefront. Marketplace performance also depends on product demand, pricing, competition, fulfilment, reviews and platform requirements.` },
      { _key: 'faq7', question: `Does marketplace optimization include product images and storefront design for sellers in ${L}?`, answer: `Yes. Product image and visual optimization, along with storefront and brand optimization, are listed services on the High Horse page. The work can help sellers in ${L} present product details and brand information more consistently.` },
      { _key: 'faq8', question: `Can High Horse guarantee higher marketplace rankings or sales for my ${L} business?`, answer: `No responsible optimization service can guarantee marketplace rankings or a specific sales result. Marketplace algorithms, competition, pricing, stock availability, reviews and buyer demand all affect performance. High Horse’s service focuses on improving listing quality, relevance, presentation and ongoing optimization for businesses in ${L}.` },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'marketplace-optimization-rajouri-garden-delhi',
    metaTitle: 'Marketplace Optimization Services in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Rajouri Garden, Delhi business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Delhi',
    slug: 'marketplace-optimization-delhi',
    metaTitle: 'Marketplace Optimization Services in Delhi | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Delhi business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Greater Noida',
    slug: 'marketplace-optimization-greater-noida',
    metaTitle: 'Marketplace Optimization Services in Greater Noida | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Greater Noida business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Ghaziabad',
    slug: 'marketplace-optimization-ghaziabad',
    metaTitle: 'Marketplace Optimization Services in Ghaziabad | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Ghaziabad business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Faridabad',
    slug: 'marketplace-optimization-faridabad',
    metaTitle: 'Marketplace Optimization Services in Faridabad | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Faridabad business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Gurugram',
    slug: 'marketplace-optimization-gurugram',
    metaTitle: 'Marketplace Optimization Services in Gurugram | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Gurugram business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
  },
  {
    location: 'Noida',
    slug: 'marketplace-optimization-noida',
    metaTitle: 'Marketplace Optimization Services in Noida | High Horse',
    metaDescription: 'Improve marketplace listing visibility and conversions for your Noida business. High Horse offers product listing, keyword, image, pricing and storefront optimization.',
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

  console.log('\n7 Marketplace Optimization location pages seeded.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
