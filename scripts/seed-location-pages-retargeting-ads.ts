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

const SVG_PATHS = {
  website:  'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4',
  dynamic:  'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7',
  cart:     'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01',
  video:    'M3 6h13v12H3z M16 10l5-3v10l-5-3',
  social:   'M7 11v9H4v-9z M7 11l4-7c1.4 0 2.3 1 2 2.4L12.4 10H18a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7',
  search:   'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8',
  email:    'M3 6h18v12H3z M3 7l9 6 9-6',
  app:      'M7 2h10v20H7z M11 18h2',
}

const WHY_IMAGE_REF = 'image-70062d1aead3a5a35cbf3873fb82b3ffc522dbfb-1024x572-webp'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SHARED_INDUSTRIES = [
  'E-commerce & D2C Brands', 'Healthcare & Doctors', 'Education & EdTech',
  'Real Estate & Property Developers', 'Fashion & Apparel', 'Jewellery & Luxury Goods',
  'Technology & SaaS', 'Manufacturing & Industrial', 'Finance & Lending',
  'Hospitality & Travel', 'Food & Beverage', 'Automobile & Auto Parts',
  'Beauty & Personal Care', 'Consumer Electronics', 'Home Decor & Interior Brands',
  'Fitness & Wellness', 'Solar & Renewable Energy', 'NGOs & Non-Profits',
  'Legal & Consulting Services', 'Media & Entertainment',
]

interface PageConfig {
  location: string
  slug: string
  metaTitle: string
  metaDescription: string
  heroParagraph1: string
  whyParagraph1: string
  whyParagraph2: string
}

function buildPage(cfg: PageConfig) {
  const L = cfg.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Retargeting Ads Services',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Retargeting Ads Agency in ${L}`,
    heroHeadline: `Retargeting Ads in ${L} That Bring Back Visitors Who Didn’t Convert`,
    heroHighlight: "Didn’t Convert",
    heroParagraphs: [
      cfg.heroParagraph1,
      `High Horse plans retargeting campaigns around the pages people visit, the actions they take and the next step that makes sense for your business in ${L}. The goal is to make follow-up advertising more relevant—not to show the same advertisement repeatedly to every past visitor.`,
    ],
    heroPoints: [
      `Reconnect With Interested Users in ${L}`,
      'Create More Conversion Opportunities',
      'Reduce Missed Enquiries and Sales',
      'Make Ads More Relevant',
      'Reach Audiences on Suitable Platforms',
      'Measure Campaign Contribution',
    ],
    heroCtaText: 'Talk to a Retargeting Expert',
    heroPhoneCtaText: 'Talk to Our Retargeting Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get a Retargeting Strategy',

    whyEyebrow: 'Why Retargeting Ads',
    whyHeading: `Work With a Retargeting Ads Agency Serving Businesses in ${L}`,
    whyParagraphs: [
      cfg.whyParagraph1,
      cfg.whyParagraph2,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Retargeting Process',
    processHeading: `Our Retargeting Ads Process for Businesses in ${L}`,
    processSubtext: `High Horse follows a structured process to plan and optimise retargeting campaigns for the audience your business wants to reach in ${L}.`,
    processSteps: [
      { _key: 'step0', title: `Audience Analysis in ${L}`, body: `Review available website and campaign data to understand which visitors from ${L} engage, convert or leave without taking action.` },
      { _key: 'step1', title: 'Location-Relevant Segmentation', body: 'Group eligible audiences by page visits, product interest, engagement and funnel stage, using available data rather than assumptions about every local visitor.' },
      { _key: 'step2', title: 'Campaign Setup and Launch', body: `Configure tracking, audiences, creatives and selected advertising platforms for the agreed service area in ${L}.` },
      { _key: 'step3', title: 'Continuous Optimization', body: 'Review campaign performance and refine audiences, creative messages, frequency and budgets based on measured results.' },
    ],

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: `Why Choose High Horse for Retargeting Ads in ${L}`,
    choiceSubtext: `High Horse focuses on campaign planning, audience relevance and performance improvement for businesses looking to reconnect with interested audiences in ${L}.`,
    differentiators: [
      `Audience Segmentation for ${L}: Build eligible audiences using actions such as page visits, product views and cart activity, where tracking permits.`,
      `Creative-Driven Campaigns: Develop follow-up ads that reflect the products or services people in ${L} previously explored.`,
      'Full-Funnel Retargeting Strategy: Plan different messages for awareness, consideration and conversion stages.',
      'Cross-Platform Campaign Execution: Coordinate campaigns across Google, Facebook, Instagram and display networks, depending on audience availability and platform rules.',
      `Conversion-Focused Optimization: Test audience groups and creative variations to improve campaign performance for the intended ${L} audience.`,
      'Transparent Reporting: Review campaign activity and tracked conversions, with reporting that distinguishes campaign data from broader business outcomes.',
    ],
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – retargeting ads growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – retargeting ads results in ${L}`,
      },
    ],

    servicesHeading: `Retargeting Ad Formats for Businesses in ${L}`,
    servicesSubtext: `Different businesses in ${L} may need different retargeting formats depending on their website, audience and conversion goal.`,
    serviceCards: [
      { _key: 'svc0', title: `Website Retargeting Ads in ${L}`, description: `Reconnect with eligible people from ${L} who visited your website and guide them back to the relevant product, service or enquiry page.`, svgPath: SVG_PATHS.website, featured: true },
      { _key: 'svc1', title: `Dynamic Product Retargeting for ${L} Ecommerce Stores`, description: 'Show eligible shoppers products they previously viewed or added to a cart, where the product catalogue, event tracking and advertising platform support dynamic ads.', svgPath: SVG_PATHS.dynamic, featured: false },
      { _key: 'svc2', title: `Cart Abandonment Campaigns for ${L} Online Shoppers`, description: 'Remind eligible shoppers who left items in their cart to return to the checkout. The reminder should be useful and should respect the platform’s audience and privacy requirements.', svgPath: SVG_PATHS.cart, featured: false },
      { _key: 'svc3', title: `Video Retargeting Ads for ${L} Audiences`, description: 'Reconnect with people who watched or interacted with your video content and show follow-up messages that fit their level of engagement.', svgPath: SVG_PATHS.video, featured: false },
      { _key: 'svc4', title: `Social Media Retargeting in ${L}`, description: `Reach eligible people in ${L} who engaged with your Facebook or Instagram content or ads, then encourage a relevant next step.`, svgPath: SVG_PATHS.social, featured: false },
      { _key: 'svc5', title: `Search Retargeting for Businesses Serving ${L}`, description: 'Use supported audience features with search campaigns to reconnect with relevant users. Availability and targeting restrictions depend on the advertising platform and campaign configuration.', svgPath: SVG_PATHS.search, featured: false },
      { _key: 'svc6', title: `Email List Retargeting for ${L} Businesses`, description: 'Use eligible customer or subscriber lists to reach matching audiences where the business has the required permissions and the platform’s policies allow it.', svgPath: SVG_PATHS.email, featured: false },
      { _key: 'svc7', title: `App Retargeting for ${L} Businesses`, description: 'Re-engage eligible app users who have become inactive and encourage them to return to the app, where app events and platform integrations are configured.', svgPath: SVG_PATHS.app, featured: false },
    ],

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse works with businesses across diverse industries in ${L} to plan retargeting campaigns that reconnect with interested visitors and support measurable conversion growth.`,
      'Our experience across different sectors helps us understand unique customer journeys, consideration cycles, and conversion paths. We develop tailored retargeting strategies that align with your audience behaviour, platform availability, and business objectives.',
      'From emerging startups to established enterprises, we help businesses recover missed opportunities through audience segmentation, creative strategy, and performance-focused retargeting campaigns.',
    ],
    industries: SHARED_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Retargeting Ads in ${L}`,
    faqs: [
      { _key: 'faq1', question: `How can retargeting ads help my business in ${L}?`, answer: `Retargeting can help your ${L} business reconnect with eligible people who previously visited your website or engaged with your ads. For example, someone who viewed a service page may see a relevant follow-up ad that directs them back to that service. Results depend on audience size, tracking, budget and campaign setup.` },
      { _key: 'faq2', question: `How do retargeting ads reach potential customers in ${L}?`, answer: `Campaigns can use eligible website or app audiences and supported social engagement audiences, then serve ads in the selected platforms. The geographic settings can be configured for ${L} and the surrounding areas your business actually serves, subject to platform options and audience availability.` },
      { _key: 'faq3', question: `How soon can a business in ${L} see retargeting ad results?`, answer: `The main High Horse service page mentions a 2–4 week period for measurable engagement. This is not a guaranteed timeline for ${L}. Actual results depend on website traffic, audience size, tracking quality, budget, creative and the conversion goal.` },
      { _key: 'faq4', question: `Which platforms should my ${L} business use for retargeting?`, answer: `The main High Horse page mentions Google Display Network, Facebook, Instagram and YouTube. The suitable mix for a business in ${L} depends on where its eligible audience is active, the campaign objective and available audience volume.` },
      { _key: 'faq5', question: `Are retargeting ads cost-effective for businesses in ${L}?`, answer: `They can be useful when enough eligible visitors are available and the campaign is well configured. Costs for a ${L} campaign depend on audience size, competition, placements, creative and budget. Retargeting does not automatically guarantee a lower cost per lead or sale.` },
      { _key: 'faq6', question: `Can retargeting ads help ecommerce stores serving ${L}?`, answer: `Yes. An ecommerce business serving ${L} may use eligible product-view or cart audiences to show relevant reminders. Dynamic product retargeting requires suitable catalogue data, event tracking, platform support and compliance with applicable privacy rules.` },
      { _key: 'faq7', question: `Do I need a large website audience to run retargeting ads in ${L}?`, answer: `Not necessarily, but the audience must meet the advertising platform’s minimum eligibility and size requirements. If your website receives limited traffic from ${L}, the available retargeting audience may be too small for consistent delivery. Audience volume should be checked before launch.` },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'retargeting-ads-agency-rajouri-garden-delhi',
    metaTitle: 'Retargeting Ads Agency in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Rajouri Garden, Delhi. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Rajouri Garden, Delhi, a shopper comparing stores, a diner checking a menu, a parent reviewing a coaching option or a resident comparing a local service may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Rajouri Garden’s retail, food, lifestyle, education and neighbourhood service businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, a visitor who viewed a product range or service page can receive a related reminder, while someone who started an enquiry can be shown a clear next step. Campaigns can be planned for Rajouri Garden and nearby West Delhi neighbourhoods, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Delhi',
    slug: 'retargeting-ads-agency-delhi',
    metaTitle: 'Retargeting Ads Agency in Delhi | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Delhi. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Delhi, a customer comparing providers, a shopper exploring product options or someone researching a service before contacting a business may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Delhi businesses serving customers across different neighbourhoods and commercial areas, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, audiences can be separated by the service pages, product categories or enquiry steps people interacted with, where tracking data supports those groups. Campaigns can be planned for the relevant neighbourhoods and service areas across Delhi, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Greater Noida',
    slug: 'retargeting-ads-agency-greater-noida',
    metaTitle: 'Retargeting Ads Agency in Greater Noida | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Greater Noida. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Greater Noida, a student comparing courses, a family researching a property or a customer reviewing a service before making an enquiry may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Greater Noida’s education, residential, retail, healthcare and professional service businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, someone who explored a course or property information page can receive a more relevant follow-up than someone who only visited the homepage. Campaigns can be planned for Greater Noida and the specific sectors or communities your business serves, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Ghaziabad',
    slug: 'retargeting-ads-agency-ghaziabad',
    metaTitle: 'Retargeting Ads Agency in Ghaziabad | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Ghaziabad. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Ghaziabad, a resident comparing a nearby provider, a parent researching education options or a shopper reviewing a product before purchase may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Ghaziabad’s retail, education, healthcare, home service and professional businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, a visitor to a particular service page can be grouped separately from someone who viewed general information or began but did not submit an enquiry. Campaigns can be planned for Ghaziabad and the neighbourhoods within your actual service area, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Faridabad',
    slug: 'retargeting-ads-agency-faridabad',
    metaTitle: 'Retargeting Ads Agency in Faridabad | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Faridabad. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Faridabad, a buyer reviewing a product range, a family comparing a service provider or a prospective customer researching a business before contacting it may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Faridabad’s manufacturing, retail, education, healthcare and local service businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, a visitor who explored a product or service page can receive relevant follow-up content, while an eligible cart abandoner can be reminded about the items they considered. Campaigns can be planned for Faridabad and the industrial, commercial or residential areas your business actually serves, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Gurugram',
    slug: 'retargeting-ads-agency-gurugram',
    metaTitle: 'Retargeting Ads Agency in Gurugram | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Gurugram. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Gurugram, a decision-maker comparing service providers, a homebuyer researching options or a customer considering a higher-value purchase may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Gurugram’s professional services, real estate, technology, retail and lifestyle businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, people who explored a specific service or solution can be placed in a different audience from those who only viewed general company information. Campaigns can be planned for Gurugram and the business districts or residential communities relevant to your service area, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
  },
  {
    location: 'Noida',
    slug: 'retargeting-ads-agency-noida',
    metaTitle: 'Retargeting Ads Agency in Noida | High Horse',
    metaDescription: 'Reconnect with eligible website visitors and engaged audiences in Noida. High Horse plans location-relevant retargeting campaigns to bring interested users back with relevant ads.',
    heroParagraph1: 'A first website visit does not always turn into an enquiry or purchase. In Noida, a professional comparing vendors, a student researching a course or a shopper checking product details before deciding may need more time or information before taking action. Retargeting gives your business another opportunity to reconnect with eligible people who have already interacted with your website, app or advertising content.',
    whyParagraph1: 'For Noida’s technology, professional service, education, retail and healthcare businesses, the customer journey can differ by product, service and buying decision. A person who has explored a specific offering may need a different reminder from someone who has only visited the homepage. High Horse can plan audience groups and creative messages around those differences, subject to available tracking data, audience size, consent and advertising-platform rules.',
    whyParagraph2: 'For example, a visitor who viewed a particular service can receive a relevant follow-up, while someone who engaged with a social campaign can be shown a suitable next-step message. Campaigns can be planned for Noida and the sectors or business areas your company serves, while the actual targeting area should match your business’s service coverage and the audience settings available on each platform.',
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

  console.log('\n7 Retargeting Ads location pages updated.\n')
  console.log('Official URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
