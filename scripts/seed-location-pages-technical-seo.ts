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
  crawl: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  speed: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  mobile: 'M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z M12 18h.01',
  code: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
  sitemap: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M6.5 10v4h11 M6.5 14v3.5 M17.5 14v0',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  redirect: 'M9 18l6-6-6-6 M15 18l6-6-6-6',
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
    service: 'Technical SEO',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },

    heroEyebrow: `Technical SEO in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Technical SEO',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Crawl & Indexing Audits', 'Speed & Core Web Vitals', 'Clear, Developer-Ready Recommendations'],
    heroCtaText: 'Get a Free Technical SEO Audit',
    heroPhoneCtaText: 'Talk to Our SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Audit',

    whyEyebrow: 'Why Technical SEO',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },

    processEyebrow: 'Our Technical SEO Process',
    processHeading: 'Our Proven Technical SEO Process for a Stronger Website Foundation',
    processSubtext: 'Technical SEO works best when issues are found, prioritised and fixed in a clear order. Our process focuses on what affects crawling, indexing and user experience first.',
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
        alt: `Google Search Console performance – technical SEO growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – technical SEO results in ${L}`,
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
  slug: 'technical-seo-services-rajouri-garden-delhi',
  metaTitle: 'Technical SEO Services in Rajouri Garden | High Horse',
  metaDescription: 'Fix crawling and indexing issues with technical SEO services in Rajouri Garden. Get a clear audit and fixes from High Horse.',
  heroHeadline: 'Technical SEO Services in Rajouri Garden to Fix What Holds Your Website Back',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Rajouri Garden to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: [
    'Many businesses in Rajouri Garden rely on their website to turn local interest into enquiries, but slow pages, mobile problems or indexing errors can quietly hold the site back. A technical review shows what stops search engines and visitors from using your site properly.',
    'At High Horse, we help businesses in Rajouri Garden find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Rajouri Garden. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Rajouri Garden',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Rajouri Garden?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Rajouri Garden?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Rajouri Garden?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Can technical SEO fix a slow website for my Rajouri Garden business?', answer: 'Technical SEO can identify the causes of slow loading, such as large images, heavy scripts or hosting issues, and recommend fixes. Some changes may need your developer or hosting provider.' },
  ],
}

// ─── PAGE 2: DELHI ───────────────────────────────────────────────────────────

const delhi: PageData = {
  location: 'Delhi',
  slug: 'technical-seo-services-delhi',
  metaTitle: 'Technical SEO Services in Delhi | High Horse',
  metaDescription: 'Build faster, crawlable websites with technical SEO services in Delhi. Improve speed, mobile usability and structure with High Horse.',
  heroHeadline: 'Technical SEO Services in Delhi for Faster, Crawlable Websites',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Delhi to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Delhi for Your Business Growth?',
  whyParagraphs: [
    'Competition in Delhi is high, and when several websites offer similar services, technical quality can make the difference. Fast, crawlable and mobile-friendly sites give search engines fewer reasons to overlook your pages.',
    'At High Horse, we help businesses in Delhi find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Delhi. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Delhi',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Delhi?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Delhi?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Delhi?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Do I need technical SEO if my website already looks good?', answer: 'A site can look good and still have crawling, indexing or speed issues that visitors do not notice. A technical audit checks what search engines can and cannot access.' },
  ],
}

// ─── PAGE 3: GREATER NOIDA ──────────────────────────────────────────────────

const greaterNoida: PageData = {
  location: 'Greater Noida',
  slug: 'technical-seo-services-greater-noida',
  metaTitle: 'Technical SEO Services in Greater Noida | High Horse',
  metaDescription: 'Create a strong website foundation with technical SEO services in Greater Noida. Fix crawl errors, sitemaps and site structure with High Horse.',
  heroHeadline: 'Technical SEO Services in Greater Noida to Build a Strong Website Foundation',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Greater Noida to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: [
    'Newer websites in Greater Noida often grow quickly with new pages, project listings and landing pages. Without a clean structure, search engines may not crawl or index all of that content correctly.',
    'At High Horse, we help businesses in Greater Noida find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Greater Noida. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Greater Noida',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Greater Noida?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Greater Noida?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Greater Noida?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Can technical SEO help a new website in Greater Noida get indexed?', answer: 'It can help by checking your sitemap, robots settings, internal links and page quality so that search engines can discover and index your pages.' },
  ],
}

// ─── PAGE 4: GHAZIABAD ──────────────────────────────────────────────────────

const ghaziabad: PageData = {
  location: 'Ghaziabad',
  slug: 'technical-seo-services-ghaziabad',
  metaTitle: 'Technical SEO Services in Ghaziabad | High Horse',
  metaDescription: 'Improve indexing and site structure with technical SEO services in Ghaziabad. Fix duplicates, redirects and crawl issues with High Horse.',
  heroHeadline: 'Technical SEO Services in Ghaziabad to Improve Crawling and Indexing',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Ghaziabad to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: [
    'Websites for Ghaziabad businesses, from real estate listings to manufacturer catalogues, often have many pages. Duplicate pages, broken links and slow loading can reduce how well those pages perform in search.',
    'At High Horse, we help businesses in Ghaziabad find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Ghaziabad. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Ghaziabad',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Ghaziabad?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Ghaziabad?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Ghaziabad?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Can technical SEO help a website with hundreds of pages?', answer: 'Yes. For larger websites we look at site structure, crawl efficiency, duplicate content, canonicals and internal linking to help search engines focus on your important pages.' },
  ],
}

// ─── PAGE 5: FARIDABAD ──────────────────────────────────────────────────────

const faridabad: PageData = {
  location: 'Faridabad',
  slug: 'technical-seo-services-faridabad',
  metaTitle: 'Technical SEO Services in Faridabad | High Horse',
  metaDescription: 'Make your website easier to crawl with technical SEO services in Faridabad. Improve speed, schema and indexing with High Horse.',
  heroHeadline: 'Technical SEO Services in Faridabad for Websites That Search Engines Understand',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Faridabad to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Faridabad for Your Business Growth?',
  whyParagraphs: [
    'Manufacturers and suppliers in Faridabad often have product and catalogue pages that need to be easy for search engines and buyers to find. Technical SEO helps make sure those pages load quickly and are indexed properly.',
    'At High Horse, we help businesses in Faridabad find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Faridabad. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Faridabad',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Faridabad?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Faridabad?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Faridabad?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Can technical SEO help product catalogue pages rank better?', answer: 'It can help by improving crawlability, page speed, structured data and internal linking so that catalogue pages are indexed properly. Rankings still depend on content and competition.' },
  ],
}

// ─── PAGE 6: GURUGRAM ───────────────────────────────────────────────────────

const gurugram: PageData = {
  location: 'Gurugram',
  slug: 'technical-seo-services-gurugram',
  metaTitle: 'Technical SEO Services in Gurugram | High Horse',
  metaDescription: 'Improve speed and search performance with technical SEO services in Gurugram. Improve Core Web Vitals and structured data with High Horse.',
  heroHeadline: 'Technical SEO Services in Gurugram to Improve Speed and Search Performance',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Gurugram to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Gurugram for Your Business Growth?',
  whyParagraphs: [
    'Gurugram businesses compete for the same high-value searches, so technical issues can be costly. Page speed, mobile usability and structured data can all affect how your site is understood and displayed in search results.',
    'At High Horse, we help businesses in Gurugram find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Gurugram. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Gurugram',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Gurugram?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Gurugram?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Gurugram?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Will technical SEO changes need developer support?', answer: 'Many fixes, such as meta tags and sitemap settings, can be done quickly. Others, like speed or structured data changes, may need developer involvement. We provide clear recommendations your developer can follow.' },
  ],
}

// ─── PAGE 7: NOIDA ──────────────────────────────────────────────────────────

const noida: PageData = {
  location: 'Noida',
  slug: 'technical-seo-services-noida',
  metaTitle: 'Technical SEO Services in Noida | High Horse',
  metaDescription: 'Make your website search-ready with technical SEO services in Noida. Fix rendering, speed and indexing issues with High Horse.',
  heroHeadline: 'Technical SEO Services in Noida to Make Your Website Search-Ready',
  heroParagraphs: [
    'Is your website holding back your search performance? High Horse provides technical SEO services in Noida to help businesses fix crawling, indexing, speed and structural issues that stop their websites from performing in search.',
    'From site audits and Core Web Vitals to structured data and site architecture, we build a strong technical foundation so your content and pages can be found, understood and used.',
  ],
  whyHeading: 'Why is High Horse the Right Technical SEO Partner in Noida for Your Business Growth?',
  whyParagraphs: [
    'Technology and ecommerce websites in Noida often use modern frameworks and many dynamic pages, which can create crawling, rendering and speed issues. A technical SEO audit helps identify and fix them before they hold back visibility.',
    'At High Horse, we help businesses in Noida find and fix the technical issues that limit their search performance. We audit your site, prioritise what matters and give clear recommendations, so your website is fast, crawlable and well structured.',
  ],
  processSteps: [
    { title: 'Technical Audit & Crawl Analysis', body: 'We crawl your website and review errors, redirects, duplicate pages, broken links and other issues that affect search engines.' },
    { title: 'Indexing & Site Structure Review', body: 'We check what is indexed, what is not and why, and review site structure, internal links, sitemaps and robots settings.' },
    { title: 'Speed & Core Web Vitals', body: 'We analyze loading performance and recommend fixes for images, scripts, caching and other factors that slow your pages down.' },
    { title: 'Structured Data & Mobile Optimization', body: 'We review mobile usability and add or fix structured data so search engines can better understand your content.' },
    { title: 'Monitoring & Reporting', body: 'We monitor crawl, index and performance data in Search Console and other tools, and report on what has improved.' },
  ],
  choiceHeading: 'More Than Fixes – Technical SEO That Supports Real Business Growth',
  choiceSubtext: 'At High Horse, we believe technical SEO should support business goals, not just clear error reports. We prioritise fixes by their impact and give clear instructions your team or developer can act on.',
  differentiators: [
    'Detailed technical audits with prioritised fixes.',
    'Focus on crawling, indexing, speed and mobile usability.',
    'Clear recommendations your developer can act on.',
    'Structured data and site architecture expertise.',
    'Technical SEO that supports content and ranking goals.',
    'Ongoing monitoring and reporting.',
  ],
  servicesHeading: 'Comprehensive Technical SEO Solutions for a Search-Ready Website',
  servicesSubtext: 'Every website has different technical needs. Our technical SEO solutions cover the key areas that decide whether search engines can access, understand and trust your pages.',
  serviceCards: [
    { title: 'Site Crawl & Indexing Audit', description: 'Find crawl errors, blocked pages, indexing problems and other issues that stop pages from appearing in search.', svgPath: SVG.crawl, featured: true },
    { title: 'Site Speed & Core Web Vitals', description: 'Improve loading speed, interactivity and visual stability to support a better experience on mobile and desktop.', svgPath: SVG.speed, featured: false },
    { title: 'Mobile Usability', description: 'Check and improve how your site works on phones and tablets, where many searches begin.', svgPath: SVG.mobile, featured: false },
    { title: 'Structured Data (Schema)', description: 'Add relevant schema markup so search engines can understand your content and display it clearly.', svgPath: SVG.code, featured: false },
    { title: 'XML Sitemap & Robots Optimization', description: 'Guide search engines to your important pages with clean sitemaps and correct robots settings.', svgPath: SVG.sitemap, featured: false },
    { title: 'Site Architecture & Internal Linking', description: 'Organise your pages and links so both users and search engines can navigate your website easily.', svgPath: SVG.link, featured: false },
    { title: 'Redirects, Canonicals & Duplicate Content', description: 'Fix redirect chains, duplicate pages and canonical issues that dilute your search performance.', svgPath: SVG.redirect, featured: false },
  ],
  industriesParagraphs: [
    'High Horse works with websites across industries in Noida. Different industries have different website structures, from large catalogues to service pages, so we tailor technical SEO to the way your site is built.',
  ],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Technical SEO Services in Noida',
  faqs: [
    { question: 'What is technical SEO?', answer: 'Technical SEO covers website elements that affect how search engines crawl, index and understand your site, such as speed, mobile usability, site structure, redirects and structured data.' },
    { question: 'Why is technical SEO important for businesses in Noida?', answer: 'Even strong content can underperform if search engines cannot access it properly or if pages load slowly. Technical SEO builds the foundation that other SEO work depends on.' },
    { question: 'What technical SEO services does High Horse provide in Noida?', answer: 'High Horse offers site crawl and indexing audits, Core Web Vitals and speed improvements, mobile usability checks, structured data, sitemap and robots optimization, site architecture and internal linking, and redirect and canonical fixes.' },
    { question: 'How do I know if my website has technical SEO issues?', answer: 'Common signs include pages not appearing in Google, slow loading, mobile layout problems, crawl errors in Search Console and traffic drops after site changes. A technical audit confirms the causes.' },
    { question: 'How long does technical SEO take to show results?', answer: 'Some fixes can be completed quickly, but search engines need time to recrawl and reassess pages. Impact depends on the issues found, your site size and competition.' },
    { question: 'How much do technical SEO services cost in Noida?', answer: 'Pricing depends on website size, platform, the issues found and the scope of implementation support. Contact High Horse for a customized proposal.' },
    { question: 'Can technical SEO help websites built on JavaScript frameworks?', answer: 'Yes. We check how search engines render and index your pages and recommend fixes for issues like rendering, lazy loading or client-side routing.' },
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

  console.log('\n7 Technical SEO location pages seeded.')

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
