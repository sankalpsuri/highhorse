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
  mapPin: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35',
  list: 'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
  star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  fileText: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  edit: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4',
  barChart: 'M18 20V10 M12 20V4 M6 20v-6',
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
  processSteps: { title: string; body: string }[]
  choiceHeading: string
  choiceSubtext: string
  differentiators: string[]
  servicesHeading: string
  servicesSubtext: string
  serviceCards: { title: string; description: string; svgPath: string; featured: boolean }[]
  industriesParagraphs: string[]
  industries: string[]
  faqHeading: string
  faqs: { question: string; answer: string }[]
}

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Local SEO',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },

    heroEyebrow: `Local SEO in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Local SEO',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Google Business Profile Optimization', 'Location-Based Keyword Targeting', 'Local Visibility & Enquiry Growth'],
    heroCtaText: 'Get a Free Local SEO Audit',
    heroPhoneCtaText: 'Talk to Our Local SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Audit',

    whyEyebrow: 'Why Local SEO',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },

    processEyebrow: 'Our Local SEO Process',
    processHeading: 'Our Proven Local SEO Process for Stronger Local Visibility',
    processSubtext: 'A strong local presence needs accurate information, relevant content and consistent monitoring. Our process focuses on understanding your service area, improving how your business appears in local results, and tracking what brings enquiries.',
    processSteps: p.processSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: p.choiceHeading,
    choiceSubtext: p.choiceSubtext,
    differentiators: p.differentiators,
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – local SEO growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – local SEO results in ${L}`,
      },
    ],

    servicesHeading: p.servicesHeading,
    servicesSubtext: p.servicesSubtext,
    serviceCards: p.serviceCards.map((c, i) => ({ _key: `svc${i}`, title: c.title, description: c.description, svgPath: c.svgPath, featured: c.featured })),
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

// ─── PAGE 1: RAJOURI GARDEN ──────────────────────────────────────────────────

const rajouriGarden: PageData = {
  location: 'Rajouri Garden, Delhi',
  slug: 'local-seo-services-rajouri-garden-delhi',
  metaTitle: 'Local SEO Services in Rajouri Garden | High Horse',
  metaDescription: 'Get found by nearby customers with local SEO services in Rajouri Garden. Improve your Google Business Profile and local rankings with High Horse.',
  heroHeadline: 'Local SEO Services in Rajouri Garden to Get Found by Nearby Customers',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Rajouri Garden to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: [
    'Rajouri Garden is a busy commercial area where customers often search for shops, restaurants, clinics and services close to them. When someone looks for a business near them in Rajouri Garden, your Google Business Profile, reviews and local pages help decide whether you appear.',
    'At High Horse, we help businesses in Rajouri Garden build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Rajouri Garden to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Rajouri Garden',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Rajouri Garden?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Rajouri Garden?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Rajouri Garden?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Rajouri Garden?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Can local SEO help my shop or restaurant in Rajouri Garden get more walk-ins?', answer: 'Local SEO can help people find your business when they search nearby by improving your Google Business Profile, local keywords and reviews. How many visits or calls this leads to depends on your offering, competition and how complete your profile is.' },
  ],
}

// ─── PAGE 2: DELHI ───────────────────────────────────────────────────────────

const delhi: PageData = {
  location: 'Delhi',
  slug: 'local-seo-services-delhi',
  metaTitle: 'Local SEO Services in Delhi | High Horse',
  metaDescription: 'Grow your visibility across the city with local SEO services in Delhi. Optimize profiles, listings and local content with High Horse.',
  heroHeadline: 'Local SEO Services in Delhi to Grow Your Visibility Across the City',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Delhi to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Delhi for Your Business Growth?',
  whyParagraphs: [
    'Delhi is made up of many neighbourhoods, and customers usually search for services in the area closest to them. A strong local SEO setup helps your business appear for the areas you serve instead of competing for one broad search across the whole city.',
    'At High Horse, we help businesses in Delhi build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Delhi to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Delhi',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Delhi?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Delhi?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Delhi?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Delhi?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Can I target multiple areas of Delhi with local SEO?', answer: 'Yes, if your business serves multiple areas or has multiple locations. We plan location pages and profiles for each area you serve, based on your service coverage.' },
  ],
}

// ─── PAGE 3: GREATER NOIDA ───────────────────────────────────────────────────

const greaterNoida: PageData = {
  location: 'Greater Noida',
  slug: 'local-seo-services-greater-noida',
  metaTitle: 'Local SEO Services in Greater Noida | High Horse',
  metaDescription: 'Be found online with local SEO services in Greater Noida. Build your Google Business Profile and local citations with High Horse.',
  heroHeadline: 'Local SEO Services in Greater Noida for Businesses Ready to Be Found Online',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Greater Noida to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: [
    'Greater Noida is a growing city where new residential projects, institutes and businesses open regularly. Local SEO helps newer businesses build visibility early, so nearby customers can find, compare and contact them.',
    'At High Horse, we help businesses in Greater Noida build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Greater Noida to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Greater Noida',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Greater Noida?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Greater Noida?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Greater Noida?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Greater Noida?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Is local SEO useful for a new business in Greater Noida?', answer: 'Yes. A new business can set up its Google Business Profile, local citations and location content early, which helps nearby customers find it as it grows.' },
  ],
}

// ─── PAGE 4: GHAZIABAD ──────────────────────────────────────────────────────

const ghaziabad: PageData = {
  location: 'Ghaziabad',
  slug: 'local-seo-services-ghaziabad',
  metaTitle: 'Local SEO Services in Ghaziabad | High Horse',
  metaDescription: 'Reach nearby customers with local SEO services in Ghaziabad. Improve local rankings, reviews and enquiries with High Horse.',
  heroHeadline: 'Local SEO Services in Ghaziabad to Reach Customers Searching Nearby',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Ghaziabad to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: [
    'Ghaziabad customers often compare several nearby options before they call or visit. Accurate business information, good reviews and location-focused content can help your business appear when people search for services in their part of the city.',
    'At High Horse, we help businesses in Ghaziabad build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Ghaziabad to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Ghaziabad',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Ghaziabad?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Ghaziabad?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Ghaziabad?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Ghaziabad?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Do I need a physical address in Ghaziabad for local SEO?', answer: 'Google Business Profile guidelines apply: a business generally needs a real location or must serve customers in person within an area. We advise you on what your business qualifies for.' },
  ],
}

// ─── PAGE 5: FARIDABAD ──────────────────────────────────────────────────────

const faridabad: PageData = {
  location: 'Faridabad',
  slug: 'local-seo-services-faridabad',
  metaTitle: 'Local SEO Services in Faridabad | High Horse',
  metaDescription: 'Strengthen your local presence with local SEO services in Faridabad. Improve Maps visibility, listings and local enquiries with High Horse.',
  heroHeadline: 'Local SEO Services in Faridabad to Strengthen Your Local Search Presence',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Faridabad to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Faridabad for Your Business Growth?',
  whyParagraphs: [
    'Faridabad has a mix of retail, healthcare, education and industrial businesses, and many customers and buyers start with a local Google search. Local SEO helps them find your address, services and contact details quickly.',
    'At High Horse, we help businesses in Faridabad build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Faridabad to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Faridabad',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Faridabad?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Faridabad?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Faridabad?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Faridabad?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Can local SEO help industrial or B2B businesses in Faridabad?', answer: 'Yes. B2B businesses and manufacturers can use local SEO so buyers searching for suppliers or services in the Faridabad area find their profile, address and contact details.' },
  ],
}

// ─── PAGE 6: GURUGRAM ───────────────────────────────────────────────────────

const gurugram: PageData = {
  location: 'Gurugram',
  slug: 'local-seo-services-gurugram',
  metaTitle: 'Local SEO Services in Gurugram | High Horse',
  metaDescription: 'Stand out in local search with local SEO services in Gurugram. Improve local rankings and Google Business Profile with High Horse.',
  heroHeadline: 'Local SEO Services in Gurugram to Stand Out in a Competitive Market',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Gurugram to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Gurugram for Your Business Growth?',
  whyParagraphs: [
    'Gurugram is a competitive market where many businesses target the same local searches. A well-maintained profile, consistent business information and relevant location content can help your business stand out when people search nearby.',
    'At High Horse, we help businesses in Gurugram build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Gurugram to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Gurugram',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Gurugram?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Gurugram?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Gurugram?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Gurugram?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'How competitive is local search in Gurugram?', answer: 'Competition varies by sector and area. We review the businesses ranking for your target searches and plan a local strategy based on what it takes to compete.' },
  ],
}

// ─── PAGE 7: NOIDA ──────────────────────────────────────────────────────────

const noida: PageData = {
  location: 'Noida',
  slug: 'local-seo-services-noida',
  metaTitle: 'Local SEO Services in Noida | High Horse',
  metaDescription: 'Turn local searches into enquiries with local SEO services in Noida. Improve Google Maps visibility and local enquiries with High Horse.',
  heroHeadline: 'Local SEO Services in Noida to Turn Local Searches into Enquiries',
  heroParagraphs: [
    'Want more nearby customers to find your business on Google and Maps? High Horse provides local SEO services in Noida to help businesses improve their visibility in location-based searches and connect with people looking for their products or services nearby.',
    'From Google Business Profile optimization and local keyword targeting to citations and location content, we build local search strategies around your business, your service area and your customers.',
  ],
  whyHeading: 'Why is High Horse the Right Local SEO Partner in Noida for Your Business Growth?',
  whyParagraphs: [
    'Noida has a large number of businesses across sectors, and customers use Google Maps and local search to compare them. Local SEO helps you show up when people search for services in their sector or neighbourhood.',
    'At High Horse, we help businesses in Noida build a stronger local search presence. We review how your business appears today, research the searches nearby customers use, and improve your profile, listings and website so your business information is clear, consistent and easy to find.',
  ],
  processSteps: [
    { title: 'Local Search Audit', body: 'We review your Google Business Profile, website, listings and current local rankings to identify gaps and opportunities.' },
    { title: 'Local Keyword & Competitor Research', body: 'We identify the searches nearby customers use, analyze competing businesses and find opportunities specific to your area and category.' },
    { title: 'Google Business Profile Optimization', body: 'We optimize your categories, services, description, photos, posts and other profile details so your business is complete and accurate.' },
    { title: 'Local Content, Citations & Reviews', body: 'We improve location pages, build consistent citations and guide you on collecting genuine customer reviews.' },
    { title: 'Monitoring & Reporting', body: 'We track local rankings, profile activity, website clicks and enquiries where tracking is available, and refine the strategy.' },
  ],
  choiceHeading: 'More Than Listings – Local SEO Focused on Real Enquiries',
  choiceSubtext: 'At High Horse, we believe local SEO should help real customers find and contact your business, not just improve a listing. We combine profile optimization, local content and consistent business information to build a presence customers can trust.',
  differentiators: [
    'Local-search audit tailored to your business and service area.',
    'Google Business Profile optimization.',
    'Location-focused keyword research and content.',
    'Consistent business information across listings.',
    'Guidance on collecting genuine customer reviews.',
    'Transparent reporting on local visibility and enquiries.',
  ],
  servicesHeading: 'Complete Local SEO Solutions to Help Nearby Customers Find You',
  servicesSubtext: 'Every business has a different service area and customer base. Our local SEO solutions cover the areas that influence how your business appears in Maps and local results.',
  serviceCards: [
    { title: 'Google Business Profile Optimization', description: 'Optimize categories, services, descriptions, photos, posts and attributes so your profile is complete and accurate.', svgPath: SVG.mapPin, featured: true },
    { title: 'Local Keyword Targeting', description: 'Research and target the location-based searches your customers use to find businesses like yours.', svgPath: SVG.search, featured: false },
    { title: 'Citation & NAP Consistency', description: 'Keep your business name, address and phone number consistent across relevant directories and listings.', svgPath: SVG.list, featured: false },
    { title: 'Review Guidance', description: 'Advise on collecting genuine customer reviews and responding to them professionally.', svgPath: SVG.star, featured: false },
    { title: 'Location Page Optimization', description: 'Improve location and service-area pages on your website with relevant content and clear contact details.', svgPath: SVG.fileText, featured: false },
    { title: 'Local Content', description: 'Create content around local topics, services and customer questions to support local relevance.', svgPath: SVG.edit, featured: false },
    { title: 'Local Reporting & Tracking', description: 'Track local rankings, profile activity, calls, direction requests and website clicks where tracking is available.', svgPath: SVG.barChart, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with businesses across industries in Noida to improve their local search visibility. Different businesses have different customer journeys, so we plan local SEO around how your customers search and decide.',
  ],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Local SEO Services in Noida',
  faqs: [
    { question: 'What is local SEO and how can it help businesses in Noida?', answer: 'Local SEO improves how your business appears in location-based searches, including Google Maps and local results. It can help nearby customers find your address, services and contact details.' },
    { question: 'Why should I hire a local SEO agency in Noida?', answer: 'A local SEO agency brings expertise in Google Business Profile, local keywords, citations and tracking. This helps you follow a structured plan instead of managing listings and content on your own.' },
    { question: 'What local SEO services does High Horse provide in Noida?', answer: 'High Horse offers Google Business Profile optimization, local keyword research, citation and NAP consistency, location page optimization, local content and local reporting.' },
    { question: 'Is Google Business Profile important for local SEO?', answer: 'Yes. It is one of the main ways businesses appear in Maps and local results. A complete, accurate and active profile can help people find and trust your business.' },
    { question: 'How long does local SEO take to show results?', answer: 'It depends on competition, your current profile and website, and the keywords you target. Some improvements may appear within a few months, while sustained local visibility requires ongoing work.' },
    { question: 'How much do local SEO services cost in Noida?', answer: 'Pricing depends on the number of locations, competition, your current setup and the scope of work. Contact High Horse for a customized local SEO proposal.' },
    { question: 'Can local SEO work for a business that serves customers across Noida sectors?', answer: 'Yes. We can plan location-focused content for the sectors or areas you serve, while keeping your Google Business Profile and website information consistent.' },
  ],
}

// ─── SEED ────────────────────────────────────────────────────────────────────

const allPages = [rajouriGarden, delhi, greaterNoida, ghaziabad, faridabad, gurugram, noida]

async function main() {
  if (!WHY_IMAGE_REF) {
    console.error('WHY_IMAGE_REF is empty — set it before seeding.')
    process.exit(1)
  }

  for (const p of allPages) {
    const existing = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: p.slug },
    )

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

  console.log('\n7 Local SEO location pages seeded.')

  console.log('\nVerifying image slots...')
  for (const p of allPages) {
    const page = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{
        "whyImage": defined(whyImage.asset._ref),
        "showcase1": defined(projectShowcases[0].image.asset._ref),
        "showcase2": defined(projectShowcases[1].image.asset._ref)
      }`,
      { slug: p.slug },
    )
    const allImages = page?.whyImage && page?.showcase1 && page?.showcase2
    console.log(`  ${p.location}: whyImage=${page?.whyImage}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${allImages ? '✓' : '✗ MISSING'}`)
  }

  console.log('\nOfficial URLs:')
  for (const p of allPages) {
    console.log(`https://www.highhorse.in/${p.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
