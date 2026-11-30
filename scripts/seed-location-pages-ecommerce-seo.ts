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

const WHY_IMAGE_REF = 'image-28780989e7696375c39e69aa66fc1b1464475248-1024x768-avif'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  product: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2',
  category: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  keyword: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35',
  sitemap: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M6.5 10v4h11 M6.5 14v3.5 M17.5 14v0',
  schema: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
  content: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  technical: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
}

interface PageData {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroHeadline: string
  heroParagraphs: string[]
  whyHeading: string
  whyParagraphs: string[]
  industriesParagraphs: string[]
  industries: string[]
  faqHeading: string
  faqs: { question: string; answer: string }[]
}

const sharedProcessSteps = [
  { title: 'Store & Catalog Audit', body: 'We review your site structure, categories, product pages, technical setup and current search performance to find opportunities.' },
  { title: 'Product & Category Keyword Research', body: 'We identify the searches shoppers use, analyze competing stores and map keywords to your categories and products.' },
  { title: 'Product & Category Page Optimization', body: 'We improve titles, descriptions, headings, content, images and internal links on your product and category pages.' },
  { title: 'Site Architecture & Technical Fixes', body: 'We address faceted navigation, duplicate pages, crawl issues, speed and structured data that affect how your store is indexed.' },
  { title: 'Content, Links & Reporting', body: 'We support buying guides and content, relevant link building, and report on rankings, traffic and revenue where tracking is available.' },
]

const sharedDifferentiators = [
  'Store-specific SEO strategies for your platform and catalogue.',
  'Product and category keyword research.',
  'Optimization of product, category and filter pages.',
  'Technical fixes for crawling, indexing and speed.',
  'Product schema and rich-result readiness.',
  'Transparent performance reporting.',
]

const sharedServiceCards = [
  { title: 'Product Page Optimization', description: 'Improve product titles, descriptions, images, specifications and internal links to match shopper searches.', svgPath: SVG.product, featured: true },
  { title: 'Category Page Optimization', description: 'Optimise category structure and content so your main collections can compete for broader product searches.', svgPath: SVG.category, featured: false },
  { title: 'Ecommerce Keyword Research', description: 'Find product and category keywords with real search demand and map them to the right pages.', svgPath: SVG.keyword, featured: false },
  { title: 'Site Architecture & Faceted Navigation', description: 'Structure categories and filters so shoppers and search engines can reach products without duplicate or wasted pages.', svgPath: SVG.sitemap, featured: false },
  { title: 'Product Schema & Rich Results', description: 'Add product structured data so price, availability and reviews can be understood by search engines.', svgPath: SVG.schema, featured: false },
  { title: 'Content & Buying Guides', description: 'Create guides and supporting content that answer shopper questions and support product pages.', svgPath: SVG.content, featured: false },
  { title: 'Technical SEO for Online Stores', description: 'Improve speed, crawling and indexing across platforms such as Shopify, WooCommerce and custom stores.', svgPath: SVG.technical, featured: false },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Ecommerce SEO',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Ecommerce SEO in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Ecommerce SEO',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Product & Category Page Optimization', 'Store Structure & Technical Health', 'Organic Traffic & Sales Growth'],
    heroCtaText: 'Get a Free Ecommerce SEO Audit',
    heroPhoneCtaText: 'Talk to Our SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Audit',
    whyEyebrow: 'Why Ecommerce SEO',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Ecommerce SEO Process',
    processHeading: 'Our Proven Ecommerce SEO Process for Online Store Growth',
    processSubtext: 'Ecommerce SEO needs a clear process that covers catalogue, structure and technical health. Our approach focuses on the pages that matter most to your sales.',
    processSteps: sharedProcessSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Rankings – Ecommerce SEO Focused on Real Store Growth',
    choiceSubtext: 'At High Horse, we believe ecommerce SEO should support revenue, not just rankings. We focus on the product and category pages that matter most, and on the technical health that keeps your store easy to crawl and use.',
    differentiators: sharedDifferentiators,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Google Search Console performance – ecommerce SEO growth in ${L}` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Google Search Console organic impressions – ecommerce SEO results in ${L}` },
    ],
    servicesHeading: 'Complete Ecommerce SEO Solutions to Help Shoppers Find Your Store',
    servicesSubtext: 'Every online store has a different catalogue, platform and customer base. Our ecommerce SEO solutions cover the areas that influence product discovery and organic sales.',
    serviceCards: sharedServiceCards.map((c, i) => ({ _key: `svc${i}`, title: c.title, description: c.description, svgPath: c.svgPath, featured: c.featured })),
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

const HERO = [
  'Want more shoppers to find your products on Google? High Horse provides ecommerce SEO services in {L} to help online stores improve product and category visibility, attract relevant organic traffic and support sales growth.',
  'From product and category page optimization to site structure, product schema and technical health, we develop store-specific SEO strategies around your catalogue, platform and customers.',
]
const WHY2 = (loc: string) => `At High Horse, we help online stores serving ${loc} and beyond improve how their products and categories appear in search. We review your catalogue, store structure and technical setup, then optimise the pages and signals that influence product discovery.`
const baseFaqs = (loc: string) => [
  { question: 'What is ecommerce SEO?', answer: 'Ecommerce SEO optimizes online stores so product and category pages appear in relevant searches, covering keyword targeting, page content, site structure, technical health and structured data.' },
  { question: `Why is ecommerce SEO important for online stores in ${loc}?`, answer: 'Many shoppers begin with a Google search. Ecommerce SEO helps your store appear for those searches and reduces dependence on paid traffic alone.' },
  { question: `What ecommerce SEO services does High Horse provide in ${loc}?`, answer: 'High Horse offers product page optimization, category page optimization, ecommerce keyword research, site architecture and faceted navigation, product schema, content and buying guides, and technical SEO for stores.' },
  { question: 'Do you work with Shopify, WooCommerce and custom stores?', answer: 'Yes. We adapt recommendations to your platform and work with your developer where changes are needed.' },
  { question: 'How long does ecommerce SEO take to show results?', answer: 'Timelines depend on the size of your catalogue, competition, current site health and the keywords targeted. SEO is generally a long-term channel requiring consistent work.' },
  { question: `How much do ecommerce SEO services cost in ${loc}?`, answer: 'Pricing depends on catalogue size, platform, competition and the scope of work. Contact High Horse for a customized ecommerce SEO proposal.' },
]

const rajouriGarden: PageData = {
  location: 'Rajouri Garden, Delhi', slug: 'ecommerce-seo-services-rajouri-garden-delhi',
  metaTitle: 'Ecommerce SEO Services in Rajouri Garden | High Horse',
  metaDescription: 'Grow organic sales with ecommerce SEO services in Rajouri Garden. Improve product and category visibility with High Horse.',
  heroHeadline: 'Ecommerce SEO Services in Rajouri Garden to Help Shoppers Find Your Products',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Retail and fashion are a big part of what Rajouri Garden is known for, and many local sellers are moving online. Ecommerce SEO helps product and category pages appear when shoppers search for what you sell.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with online stores across industries in Rajouri Garden. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'Can ecommerce SEO help a Rajouri Garden retailer sell online?', answer: 'It can help your products appear in search when shoppers look for them by improving product pages, categories and site structure. Sales depend on price, product quality, competition and the buying experience.' }],
}

const delhi: PageData = {
  location: 'Delhi', slug: 'ecommerce-seo-services-delhi',
  metaTitle: 'Ecommerce SEO Services in Delhi | High Horse',
  metaDescription: 'Help shoppers find your products with ecommerce SEO services in Delhi. Optimize product pages and categories with High Horse.',
  heroHeadline: 'Ecommerce SEO Services in Delhi to Grow Organic Sales for Your Store',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['Delhi has a huge shopper base and many online stores competing for the same product searches. Optimised category pages, clear product content and a clean store structure help your products be found.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with online stores across industries in Delhi. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Does ecommerce SEO work for stores on Shopify or WooCommerce?', answer: "Yes. We work with Shopify, WooCommerce and custom platforms, adapting recommendations to the platform's capabilities." }],
}

const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'ecommerce-seo-services-greater-noida',
  metaTitle: 'Ecommerce SEO Services in Greater Noida | High Horse',
  metaDescription: "Build your store's search presence with ecommerce SEO services in Greater Noida. Set up clean structure and category pages with High Horse.",
  heroHeadline: "Ecommerce SEO Services in Greater Noida to Build Your Online Store's Search Presence",
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Online stores based in Greater Noida are often newer brands building visibility from scratch. Ecommerce SEO helps them create a strong base of product, category and content pages that search engines understand.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with online stores across industries in Greater Noida. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can a new online store in Greater Noida rank on Google?', answer: 'A new store can build visibility by setting up a clean structure, optimised category pages and useful content from the start. SEO generally takes time and consistent work.' }],
}

const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'ecommerce-seo-services-ghaziabad',
  metaTitle: 'Ecommerce SEO Services in Ghaziabad | High Horse',
  metaDescription: 'Reach more shoppers with ecommerce SEO services in Ghaziabad. Improve product pages and site structure with High Horse.',
  heroHeadline: 'Ecommerce SEO Services in Ghaziabad to Reach Shoppers Beyond Your City',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad sellers and retailers are increasingly selling beyond their local market. Ecommerce SEO helps your products appear for shoppers across cities, not only nearby.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with online stores across industries in Ghaziabad. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can ecommerce SEO help me sell to customers outside Ghaziabad?', answer: 'Yes. Ecommerce SEO targets product and category searches rather than a single location, so your store can reach shoppers in other cities, subject to your delivery coverage.' }],
}

const faridabad: PageData = {
  location: 'Faridabad', slug: 'ecommerce-seo-services-faridabad',
  metaTitle: 'Ecommerce SEO Services in Faridabad | High Horse',
  metaDescription: 'Get your catalogue found with ecommerce SEO services in Faridabad. Optimize catalogue pages and specifications with High Horse.',
  heroHeadline: 'Ecommerce SEO Services in Faridabad to Get Your Product Catalogue Found',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturers and traders in Faridabad are increasingly selling products online, whether to consumers or business buyers. Ecommerce SEO helps your catalogue pages appear for the product searches buyers use.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with online stores across industries in Faridabad. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can ecommerce SEO help B2B product sellers in Faridabad?', answer: 'Yes. B2B sellers can optimise catalogue pages, product specifications and category structure for the searches buyers use when looking for products or suppliers.' }],
}

const gurugram: PageData = {
  location: 'Gurugram', slug: 'ecommerce-seo-services-gurugram',
  metaTitle: 'Ecommerce SEO Services in Gurugram | High Horse',
  metaDescription: 'Compete for product searches with ecommerce SEO services in Gurugram. Improve category pages and technical health with High Horse.',
  heroHeadline: 'Ecommerce SEO Services in Gurugram to Compete for Product Searches',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram ecommerce and D2C brands operate in a crowded space where product search visibility matters. Ecommerce SEO helps your category and product pages compete for relevant shopping searches.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with online stores across industries in Gurugram. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do you improve category pages for ecommerce SEO?', answer: 'We review search intent, page titles, headings, descriptions, internal links and filters, and recommend changes so category pages match what shoppers are looking for.' }],
}

const noida: PageData = {
  location: 'Noida', slug: 'ecommerce-seo-services-noida',
  metaTitle: 'Ecommerce SEO Services in Noida | High Horse',
  metaDescription: "Grow your store's visibility with ecommerce SEO services in Noida. Improve category structure and product pages with High Horse.",
  heroHeadline: "Ecommerce SEO Services in Noida to Grow Your Store's Organic Visibility",
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Ecommerce SEO Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Noida is home to many ecommerce and D2C brands, so competition for product searches is strong. Ecommerce SEO focuses on category structure, product page quality and technical health to help your store stand out.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with online stores across industries in Noida. Different product categories behave differently in search, so we plan ecommerce SEO around your catalogue and customers.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Ecommerce SEO Services in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can ecommerce SEO reduce dependence on paid ads?', answer: 'It can complement paid advertising by building organic visibility for product and category searches. Organic results take time to build, so many brands use both together.' }],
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
  console.log('\n7 Ecommerce SEO location pages seeded.')
  console.log('\nVerifying image slots...')
  for (const p of allPages) {
    const page = await client.fetch(`*[_type == "serviceLocationPage" && slug.current == $slug][0]{ "whyImage": defined(whyImage.asset._ref), "showcase1": defined(projectShowcases[0].image.asset._ref), "showcase2": defined(projectShowcases[1].image.asset._ref) }`, { slug: p.slug })
    const ok = page?.whyImage && page?.showcase1 && page?.showcase2
    console.log(`  ${p.location}: whyImage=${page?.whyImage}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${ok ? '✓' : '✗ MISSING'}`)
  }
  console.log('\nOfficial URLs:')
  for (const p of allPages) { console.log(`https://www.highhorse.in/${p.slug}`) }
}

main().catch((err) => { console.error(err); process.exit(1) })
