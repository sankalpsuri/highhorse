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

const WHY_IMAGE_REF = ''
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  setup: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  category: 'M4 6h16M4 12h16M4 18h7',
  description: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  photos: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  posts: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  reviews: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  insights: 'M3 3v18h18 M7 16l4-5 4 3 5-7',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Profile Audit & Verification Support', body: 'We review your existing profile, check for duplicates or inaccuracies and support verification so your profile is ready to be shown.' },
  { title: 'Category, Service & Detail Optimization', body: 'We select accurate primary and secondary categories and complete services, attributes, hours and contact details.' },
  { title: 'Photos, Description & Posts', body: 'We improve your business description, guide you on quality photos and plan regular posts about offers, updates and services.' },
  { title: 'Reviews & Q&A Guidance', body: 'We guide you on asking happy customers for genuine reviews, responding professionally and managing questions.' },
  { title: 'Monitoring & Reporting', body: 'We track profile views, searches, calls, direction requests and website clicks from the profile insights available, and refine the profile.' },
]
const sharedDiff = [
  'Profile audit covering accuracy, completeness and duplicates.',
  'Accurate categories, services and attributes.',
  'Quality photo and post guidance.',
  'Genuine review and Q&A management support.',
  'Compliance with Google\'s guidelines.',
  'Transparent reporting on profile performance.',
]
const sharedCards = [
  { title: 'Profile Setup & Verification Support', description: 'Create or claim your profile and support the verification process.', svgPath: SVG.setup, featured: true },
  { title: 'Category & Service Optimization', description: 'Choose accurate categories and list your services and products clearly.', svgPath: SVG.category, featured: false },
  { title: 'Business Description & Attributes', description: 'Write a clear description and complete relevant attributes and details.', svgPath: SVG.description, featured: false },
  { title: 'Photos & Visual Content', description: 'Guide you on quality photos and visuals that represent your business well.', svgPath: SVG.photos, featured: false },
  { title: 'Google Posts', description: 'Plan and publish posts about offers, updates and events.', svgPath: SVG.posts, featured: false },
  { title: 'Review & Q&A Management', description: 'Guide genuine review collection and help with professional replies and answers.', svgPath: SVG.reviews, featured: false },
  { title: 'Profile Insights & Reporting', description: 'Track views, calls, direction requests and website clicks from available insights.', svgPath: SVG.insights, featured: false },
]

const HERO = [
  'Want your business to look complete and trustworthy when customers find it on Google Maps and Search? High Horse provides Google Business Profile optimization in {L} to help businesses present accurate information and connect with nearby customers.',
  'From profile setup and verification support to categories, services, photos, posts and review guidance, we help you build and maintain a profile that reflects your business.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} get the most from their Google Business Profile. We review your current profile, fix inaccuracies, complete every relevant section and keep it updated, so customers see correct and helpful information.`
const baseFaqs = (loc: string) => [
  { question: 'What is Google Business Profile optimization?', answer: 'It is the process of completing and improving your Google Business Profile, including categories, services, photos, hours, description and posts, so your business appears accurately in Maps and local search.' },
  { question: `Why is Google Business Profile important for businesses in ${loc}?`, answer: 'Customers use it to find addresses, phone numbers, hours and reviews before contacting a business. An optimized profile can help your business appear and be trusted in local results.' },
  { question: `What does High Horse include in Google Business Profile optimization in ${loc}?`, answer: 'High Horse covers profile setup and verification support, categories and services, descriptions, photos, posts, Q&A, review guidance, insights tracking and ongoing updates.' },
  { question: 'Can you guarantee a top position on Google Maps?', answer: 'No. Local rankings depend on relevance, distance and prominence, and Google controls them. We improve what we can control and report on progress transparently.' },
  { question: 'Do you help collect customer reviews?', answer: 'We guide you on asking happy customers for genuine reviews and responding professionally. We do not create or buy fake reviews, which violate Google\'s policies.' },
  { question: `How much does Google Business Profile optimization cost in ${loc}?`, answer: 'Pricing depends on the number of locations, your current profile status and the support you need. Contact High Horse for a customized proposal.' },
]

function buildPage(p: PageData) {
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Google Business Profile Optimization',
    location: p.location,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `GBP Optimization in ${p.location}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Google Business Profile',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Complete, Accurate Profile Setup', 'Photos, Posts & Service Details', 'Review Guidance & Ongoing Updates'],
    heroCtaText: 'Get a Free Profile Audit',
    heroPhoneCtaText: 'Talk to Our Local SEO Experts',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Get Your Free Audit',
    whyEyebrow: 'Why GBP Optimization',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    ...(WHY_IMAGE_REF ? { whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } } } : {}),
    processEyebrow: 'Our GBP Process',
    processHeading: 'Our Proven Google Business Profile Optimization Process',
    processSubtext: 'A strong profile needs accurate information, quality content and regular upkeep. Our process covers all three.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than a Listing – A Profile That Helps Customers Choose You',
    choiceSubtext: 'At High Horse, we believe a Google Business Profile should give customers clear, correct information and a reason to contact you. We follow Google\'s guidelines and focus on accuracy and genuine engagement.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Google Search Console performance – GBP optimization growth in ${p.location}` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Google Search Console organic impressions – GBP optimization results in ${p.location}` },
    ],
    servicesHeading: 'Complete Profile Solutions to Help Customers Find and Trust Your Business',
    servicesSubtext: 'Every business needs a different mix of profile details. Our solutions cover the areas that influence how your business appears and how customers respond.',
    serviceCards: sharedCards.map((c, i) => ({ _key: `svc${i}`, title: c.title, description: c.description, svgPath: c.svgPath, featured: c.featured })),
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

const rajouriGarden: PageData = {
  location: 'Rajouri Garden, Delhi', slug: 'google-business-profile-optimization-rajouri-garden-delhi',
  metaTitle: 'Google Business Profile Optimization in Rajouri Garden | High Horse',
  metaDescription: 'Get found on Google Maps with Google Business Profile optimization in Rajouri Garden. Photos, posts and reviews with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Rajouri Garden to Get Found on Google Maps',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['In Rajouri Garden, many customers decide where to go from what they see on Google Maps: your photos, hours, reviews and directions. A complete, accurate Google Business Profile makes that first impression work for you.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse works with businesses across industries in Rajouri Garden. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'How can a Google Business Profile help my shop in Rajouri Garden?', answer: 'It lets customers see your address, hours, photos, reviews and directions in Maps and Search. A complete and accurate profile can make it easier for nearby customers to choose and contact you.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'google-business-profile-optimization-delhi',
  metaTitle: 'Google Business Profile Optimization in Delhi | High Horse',
  metaDescription: 'Strengthen your profile with Google Business Profile optimization in Delhi. Optimize categories and services with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Delhi to Strengthen Your Profile Across the City',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['With so many businesses listed across Delhi, a basic profile is easy to overlook. Complete, accurate and active profiles give customers the information they need to choose you.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse works with businesses across industries in Delhi. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Can I manage multiple profiles for different Delhi locations?', answer: 'Yes. If your business has several locations, each can have its own profile with its own address, hours and details. We help set up and manage them consistently.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'google-business-profile-optimization-greater-noida',
  metaTitle: 'Google Business Profile Optimization in Greater Noida | High Horse',
  metaDescription: 'Set up a complete profile with Google Business Profile optimization in Greater Noida. Setup and verification support with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Greater Noida to Set Up a Complete, Trusted Profile',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['New businesses in Greater Noida can start strong by setting up and verifying their profile correctly from day one. A well-built profile helps nearby customers find, trust and contact you as your business grows.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Greater Noida. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can a new business set up a Google Business Profile in Greater Noida?', answer: 'Yes. A new business can create and verify its profile, then add categories, services, photos and hours. Google may require verification before the profile is shown.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'google-business-profile-optimization-ghaziabad',
  metaTitle: 'Google Business Profile Optimization in Ghaziabad | High Horse',
  metaDescription: 'Help customers choose you with Google Business Profile optimization in Ghaziabad. Improve details and reviews with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Ghaziabad to Help Nearby Customers Choose You',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Customers in Ghaziabad often compare several profiles side by side before calling or visiting. Clear categories, current hours, real photos and genuine reviews help your profile stand out in that comparison.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Ghaziabad. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Can you help if my Ghaziabad profile was suspended or has duplicate listings?', answer: 'We can review the issue, advise on what Google\'s guidelines allow and help with the reinstatement or duplicate-removal process. Outcomes depend on Google\'s review.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'google-business-profile-optimization-faridabad',
  metaTitle: 'Google Business Profile Optimization in Faridabad | High Horse',
  metaDescription: 'Keep your profile accurate with Google Business Profile optimization in Faridabad. Keep hours and details current with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Faridabad to Keep Your Profile Accurate and Active',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Whether you run a shop, clinic or an industrial unit in Faridabad, people look for your address, hours and phone number on Google first. Keeping that information accurate avoids lost calls and wrong visits.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse works with businesses across industries in Faridabad. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can an industrial or B2B business in Faridabad use a Google Business Profile?', answer: 'Yes, if it meets Google\'s eligibility guidelines, such as having a staffed location customers can visit or serving customers in person. We advise on what your business qualifies for.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'google-business-profile-optimization-gurugram',
  metaTitle: 'Google Business Profile Optimization in Gurugram | High Horse',
  metaDescription: 'Stand out on Maps with Google Business Profile optimization in Gurugram. Improve your profile with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Gurugram to Stand Out Among Competing Profiles',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['Gurugram has many competing profiles in the same categories, so details matter. Well-chosen categories, services, photos and regular updates help your profile communicate what makes your business different.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse works with businesses across industries in Gurugram. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'How do I make my Gurugram profile stand out from competitors?', answer: 'Complete every relevant section, choose accurate categories, add real photos, list services, post regularly and respond to reviews. These details help customers understand your business.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'google-business-profile-optimization-noida',
  metaTitle: 'Google Business Profile Optimization in Noida | High Horse',
  metaDescription: 'Turn views into calls with Google Business Profile optimization in Noida. Improve profile insights with High Horse.',
  heroHeadline: 'Google Business Profile Optimization in Noida to Turn Profile Views into Calls and Visits',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Google Business Profile Optimization Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Businesses in Noida often serve customers across several sectors, and customers use Maps to find the closest option. A properly set-up profile, with the right service areas and information, helps you appear where it matters.', WHY2('Noida')],
  industriesParagraphs: ['High Horse works with businesses across industries in Noida. Each industry has different details customers look for, so we tailor the profile to your business type.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Google Business Profile Optimization in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Can I show the areas I serve across Noida on my profile?', answer: 'If you serve customers at their location, you can add service areas to your profile. We help you set them up according to Google\'s guidelines.' }],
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
  console.log('\n7 Google Business Profile Optimization location pages seeded.')
  console.log('\nVerifying image slots...')
  for (const p of allPages) {
    const page = await client.fetch(`*[_type == "serviceLocationPage" && slug.current == $slug][0]{ "whyImage": defined(whyImage.asset._ref), "showcase1": defined(projectShowcases[0].image.asset._ref), "showcase2": defined(projectShowcases[1].image.asset._ref) }`, { slug: p.slug })
    const whyOk = WHY_IMAGE_REF ? page?.whyImage : true
    const ok = whyOk && page?.showcase1 && page?.showcase2
    console.log(`  ${p.location}: whyImage=${WHY_IMAGE_REF ? page?.whyImage : 'N/A (no service page)'}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${ok ? '✓' : '✗ MISSING'}`)
  }
  console.log('\nOfficial URLs:')
  for (const p of allPages) { console.log(`https://www.highhorse.in/${p.slug}`) }
}

main().catch((err) => { console.error(err); process.exit(1) })
