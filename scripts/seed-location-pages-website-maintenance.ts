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

const WHY_IMAGE_REF = 'image-6e9ce1fc479193f4eef915ce759d7aecc83f4313-1024x747-webp'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const SVG = {
  updates: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4',
  backup: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  security: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  speed: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  bugfix: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  content: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  uptime: 'M22 12h-4l-3 9L9 3l-3 9H2',
}

interface PageData {
  location: string; slug: string; metaTitle: string; metaDescription: string
  heroHeadline: string; heroParagraphs: string[]
  whyHeading: string; whyParagraphs: string[]
  industriesParagraphs: string[]; industries: string[]
  faqHeading: string; faqs: { question: string; answer: string }[]
}

const sharedSteps = [
  { title: 'Website Health Check', body: 'We review your website\'s software, security, speed, broken links, forms and backups to find existing issues.' },
  { title: 'Maintenance Plan & Access Setup', body: 'We agree a maintenance schedule and scope, and set up the access, backups and monitoring we need.' },
  { title: 'Updates, Backups & Security', body: 'We update software, plugins and themes, take backups before changes and monitor for security issues.' },
  { title: 'Performance & SEO Checks', body: 'We check speed, uptime, indexing and key pages so maintenance supports your search performance.' },
  { title: 'Reporting & Support', body: 'We report on the work done and respond to bug fixes and content change requests within the agreed scope.' },
]
const sharedDiff = [
  'Regular health checks and maintenance schedules.',
  'Backups before major updates.',
  'Security monitoring and clean-up support.',
  'Performance and SEO checks included.',
  'Support for bug fixes and content changes.',
  'Transparent reports on work completed.',
]
const sharedCards = [
  { title: 'Software, Plugin & Theme Updates', description: 'Keep your platform, plugins and themes updated and compatible.', svgPath: SVG.updates, featured: true },
  { title: 'Backups & Restore Support', description: 'Set up regular backups and support restoring the site if something goes wrong.', svgPath: SVG.backup, featured: false },
  { title: 'Security Monitoring & Malware Checks', description: 'Monitor for security issues and support clean-up when needed.', svgPath: SVG.security, featured: false },
  { title: 'Speed & Performance Optimization', description: 'Check and improve loading speed and Core Web Vitals.', svgPath: SVG.speed, featured: false },
  { title: 'Bug Fixes & Technical Support', description: 'Fix errors, broken forms and layout issues.', svgPath: SVG.bugfix, featured: false },
  { title: 'Content & Page Updates', description: 'Update text, images and pages within the agreed scope.', svgPath: SVG.content, featured: false },
  { title: 'Uptime Monitoring & Reports', description: 'Monitor availability and share clear reports on work done.', svgPath: SVG.uptime, featured: false },
]

const HERO = [
  'Is your website slow, outdated or at risk of breaking? High Horse provides website maintenance services in {L} to help businesses keep their websites secure, fast, updated and working properly.',
  'From updates, backups and security monitoring to speed checks, bug fixes and content changes, we look after your website so you can focus on your business.',
]
const WHY2 = (loc: string) => `At High Horse, we help businesses in ${loc} keep their websites in good health. We review your site, set up a maintenance routine and handle updates, backups, monitoring and fixes, so small problems are caught before they affect visitors or search performance.`
const baseFaqs = (loc: string) => [
  { question: 'What is website maintenance?', answer: 'Website maintenance is the ongoing work of keeping a website updated, secure, fast and working properly, including software updates, backups, monitoring and fixes.' },
  { question: `Why is website maintenance important for businesses in ${loc}?`, answer: 'Outdated or unmonitored websites can become slow, insecure or broken, which can lose enquiries and affect search performance. Regular maintenance helps prevent these problems.' },
  { question: `What website maintenance services does High Horse provide in ${loc}?`, answer: 'High Horse offers software, plugin and theme updates, backups, security monitoring, speed optimization, bug fixes, content updates and uptime monitoring with reports.' },
  { question: 'Do you offer one-time fixes or only monthly plans?', answer: 'We can handle one-time fixes as well as ongoing monthly maintenance plans, depending on your needs.' },
  { question: 'How quickly do you respond to website issues?', answer: 'Response times depend on your plan and the severity of the issue. We agree support terms in advance.' },
  { question: `How much do website maintenance services cost in ${loc}?`, answer: 'Pricing depends on your platform, website size, update frequency and support level. Contact High Horse for a customized maintenance plan.' },
]

function buildPage(p: PageData) {
  const L = p.location
  return {
    _type: 'serviceLocationPage' as const,
    service: 'Website Maintenance',
    location: L,
    slug: { _type: 'slug', current: p.slug },
    seo: { _type: 'seo', metaTitle: p.metaTitle, metaDescription: p.metaDescription },
    heroEyebrow: `Website Maintenance Services in ${L}`,
    heroHeadline: p.heroHeadline,
    heroHighlight: 'Website Maintenance',
    heroParagraphs: p.heroParagraphs,
    heroPoints: ['Updates, Backups & Security Monitoring', 'Speed & Performance Checks', 'Bug Fixes & Content Updates'],
    heroCtaText: 'Get a Free Website Health Check',
    heroPhoneCtaText: 'Talk to Our Website Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',
    whyEyebrow: 'Why Website Maintenance',
    whyHeading: p.whyHeading,
    whyParagraphs: p.whyParagraphs,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    processEyebrow: 'Our Maintenance Process',
    processHeading: 'Our Proven Website Maintenance Process',
    processSubtext: 'Regular care prevents most website problems. Our process covers a health check, a routine schedule and a fast response when something needs fixing.',
    processSteps: sharedSteps.map((s, i) => ({ _key: `step${i}`, title: s.title, body: s.body })),
    choiceEyebrow: 'Why Choose Us',
    choiceHeading: 'More Than Updates – Maintenance That Protects Your Website and Business',
    choiceSubtext: 'At High Horse, we believe maintenance should prevent problems, not just fix them. We keep your website updated, backed up and monitored so it stays reliable.',
    differentiators: sharedDiff,
    projectShowcases: [
      { _key: 'proj1', title: 'US Moving Company', image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } }, alt: `Website maintenance and performance results in ${L} – High Horse` },
      { _key: 'proj2', title: 'Electronic Brand', image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } }, alt: `Website uptime and security maintenance in ${L} – High Horse` },
    ],
    servicesHeading: 'Complete Maintenance Solutions to Keep Your Website Healthy',
    servicesSubtext: 'Every website has different needs. Our maintenance solutions cover the areas that keep it secure, fast and working.',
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
  location: 'Rajouri Garden, Delhi', slug: 'website-maintenance-services-rajouri-garden-delhi',
  metaTitle: 'Website Maintenance Services in Rajouri Garden | High Horse',
  metaDescription: 'Keep your website secure and working with website maintenance in Rajouri Garden. Updates, backups and security with High Horse.',
  heroHeadline: 'Website Maintenance Services in Rajouri Garden to Keep Your Website Secure and Working',
  heroParagraphs: [HERO[0].replace('{L}', 'Rajouri Garden'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Rajouri Garden for Your Business Growth?',
  whyParagraphs: ['Many Rajouri Garden businesses rely on their website for enquiries, but it may only get attention when something breaks. Regular maintenance helps avoid broken forms, slow pages and security issues that cost leads.', WHY2('Rajouri Garden')],
  industriesParagraphs: ['High Horse maintains websites across industries in Rajouri Garden. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Retail & Fashion', 'Restaurants & Food Businesses', 'Jewellery & Luxury Goods', 'Healthcare & Clinics', 'Education & Coaching', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Rajouri Garden',
  faqs: [...baseFaqs('Rajouri Garden'), { question: 'How often should my Rajouri Garden website be maintained?', answer: 'Most websites benefit from monthly updates and checks, with more frequent monitoring for ecommerce or high-traffic sites. We recommend a schedule based on your website and how often it changes.' }],
}
const delhi: PageData = {
  location: 'Delhi', slug: 'website-maintenance-services-delhi',
  metaTitle: 'Website Maintenance Services in Delhi | High Horse',
  metaDescription: 'Keep your website fast and reliable with website maintenance in Delhi. Updates, speed checks and support with High Horse.',
  heroHeadline: 'Website Maintenance Services in Delhi to Keep Your Website Fast and Reliable',
  heroParagraphs: [HERO[0].replace('{L}', 'Delhi'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Delhi for Your Business Growth?',
  whyParagraphs: ['With so many competing websites in Delhi, a slow or broken site quickly loses visitors. Ongoing maintenance keeps your website reliable, fast and ready for customers at all times.', WHY2('Delhi')],
  industriesParagraphs: ['High Horse maintains websites across industries in Delhi. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Ecommerce & Product Brands', 'Healthcare & Clinics', 'Education & Coaching', 'Real Estate & Property', 'Hospitality & Travel', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Delhi',
  faqs: [...baseFaqs('Delhi'), { question: 'Which platforms do you maintain?', answer: 'We maintain websites on WordPress, Shopify, WooCommerce and custom platforms. We review your setup first and confirm what we can support.' }],
}
const greaterNoida: PageData = {
  location: 'Greater Noida', slug: 'website-maintenance-services-greater-noida',
  metaTitle: 'Website Maintenance Services in Greater Noida | High Horse',
  metaDescription: 'Keep your growing website error-free with website maintenance in Greater Noida. Updates, fixes and monitoring with High Horse.',
  heroHeadline: 'Website Maintenance Services in Greater Noida to Keep Your Growing Website Error-Free',
  heroParagraphs: [HERO[0].replace('{L}', 'Greater Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Greater Noida for Your Business Growth?',
  whyParagraphs: ['Websites for growing businesses in Greater Noida change often, with new pages, offers and plugins. Without regular maintenance, updates can introduce errors or leave security gaps.', WHY2('Greater Noida')],
  industriesParagraphs: ['High Horse maintains websites across industries in Greater Noida. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Real Estate & Property', 'Education & Coaching', 'Ecommerce & Product Brands', 'Healthcare & Clinics', 'Restaurants & Food Businesses', 'Technology & SaaS'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Greater Noida',
  faqs: [...baseFaqs('Greater Noida'), { question: 'Can you maintain a website that was built by another agency?', answer: 'Yes. We start with a health check and documentation review, then take over maintenance once we have the access and information we need.' }],
}
const ghaziabad: PageData = {
  location: 'Ghaziabad', slug: 'website-maintenance-services-ghaziabad',
  metaTitle: 'Website Maintenance Services in Ghaziabad | High Horse',
  metaDescription: 'Keep your website updated with website maintenance services in Ghaziabad. Backups, security and updates with High Horse.',
  heroHeadline: 'Website Maintenance Services in Ghaziabad to Keep Your Website Updated and Protected',
  heroParagraphs: [HERO[0].replace('{L}', 'Ghaziabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Ghaziabad for Your Business Growth?',
  whyParagraphs: ['Ghaziabad businesses with WordPress and similar websites need regular updates to plugins and themes. Skipped updates are a common cause of security problems and compatibility errors.', WHY2('Ghaziabad')],
  industriesParagraphs: ['High Horse maintains websites across industries in Ghaziabad. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Retail & Fashion', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Manufacturing & Industrial', 'Professional & B2B Services'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Ghaziabad',
  faqs: [...baseFaqs('Ghaziabad'), { question: 'Will you keep backups of my website?', answer: 'Yes. We set up regular backups and take one before major updates, so the site can be restored if something goes wrong. Backup storage and restore time depend on your hosting.' }],
}
const faridabad: PageData = {
  location: 'Faridabad', slug: 'website-maintenance-services-faridabad',
  metaTitle: 'Website Maintenance Services in Faridabad | High Horse',
  metaDescription: 'Keep your site running smoothly with website maintenance in Faridabad. Fixes, content updates and monitoring with High Horse.',
  heroHeadline: 'Website Maintenance Services in Faridabad to Keep Your Business Website Running Smoothly',
  heroParagraphs: [HERO[0].replace('{L}', 'Faridabad'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Faridabad for Your Business Growth?',
  whyParagraphs: ['Manufacturer and B2B websites in Faridabad often sit unchanged for long periods, while the software behind them ages. Maintenance keeps catalogues, forms and contact pages working.', WHY2('Faridabad')],
  industriesParagraphs: ['High Horse maintains websites across industries in Faridabad. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Manufacturing & Industrial', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics', 'Restaurants & Food Businesses'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Faridabad',
  faqs: [...baseFaqs('Faridabad'), { question: 'Can you make small content changes on my website?', answer: 'Yes. Text edits, image changes, new pages and similar updates can be included in a maintenance plan, within the agreed scope.' }],
}
const gurugram: PageData = {
  location: 'Gurugram', slug: 'website-maintenance-services-gurugram',
  metaTitle: 'Website Maintenance Services in Gurugram | High Horse',
  metaDescription: 'Protect your reputation with website maintenance services in Gurugram. Security, speed and support with High Horse.',
  heroHeadline: 'Website Maintenance Services in Gurugram to Protect Your Online Reputation',
  heroParagraphs: [HERO[0].replace('{L}', 'Gurugram'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Gurugram for Your Business Growth?',
  whyParagraphs: ['A professional image matters for Gurugram businesses. Broken links, slow loading and security warnings can damage credibility, so regular checks and fixes help protect your reputation.', WHY2('Gurugram')],
  industriesParagraphs: ['High Horse maintains websites across industries in Gurugram. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Technology & SaaS', 'Professional & B2B Services', 'Real Estate & Property', 'Finance & Business Services', 'Ecommerce & Product Brands', 'Education & Coaching'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Gurugram',
  faqs: [...baseFaqs('Gurugram'), { question: 'What happens if my website is hacked?', answer: 'We can investigate, remove malware where possible, restore from a clean backup and recommend security improvements. Response depends on your plan, hosting and the type of attack.' }],
}
const noida: PageData = {
  location: 'Noida', slug: 'website-maintenance-services-noida',
  metaTitle: 'Website Maintenance Services in Noida | High Horse',
  metaDescription: 'Keep your store running with website maintenance services in Noida. Monitoring, updates and fixes with High Horse.',
  heroHeadline: 'Website Maintenance Services in Noida to Keep Your Store and Integrations Running',
  heroParagraphs: [HERO[0].replace('{L}', 'Noida'), HERO[1]],
  whyHeading: 'Why is High Horse the Right Website Maintenance Partner in Noida for Your Business Growth?',
  whyParagraphs: ['Ecommerce and technology websites in Noida depend on integrations, payment gateways and plugins that need ongoing attention. Maintenance helps catch issues before customers do.', WHY2('Noida')],
  industriesParagraphs: ['High Horse maintains websites across industries in Noida. Each type of site has different risks and needs, so we tailor maintenance to how yours works.'],
  industries: ['Technology & SaaS', 'Startups & Emerging Brands', 'Ecommerce & Product Brands', 'Real Estate & Property', 'Education & Coaching', 'Healthcare & Clinics'],
  faqHeading: 'Frequently Asked Questions About Website Maintenance Services in Noida',
  faqs: [...baseFaqs('Noida'), { question: 'Do you monitor website uptime and speed?', answer: 'Yes. We can set up uptime monitoring and run regular speed checks, and alert you when issues need attention.' }],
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
  console.log('\n7 Website Maintenance location pages seeded.')

  const serviceName = 'Website Maintenance'
  const existingDefaults = await client.fetch(
    `*[_type == "serviceImageDefaults" && serviceName == $serviceName][0]{ _id }`,
    { serviceName }
  )
  const defaultsDoc = {
    _type: 'serviceImageDefaults' as const,
    serviceName,
    whyImage: { _type: 'image', asset: { _type: 'reference', _ref: WHY_IMAGE_REF } },
    showcaseImage1: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
    showcaseImage2: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
  }
  if (existingDefaults) {
    const { _type: _, ...patchFields } = defaultsDoc
    await client.patch(existingDefaults._id).set(patchFields).commit()
    console.log(`\nUpdated serviceImageDefaults for "${serviceName}" (${existingDefaults._id})`)
  } else {
    const created = await client.create(defaultsDoc)
    console.log(`\nCreated serviceImageDefaults for "${serviceName}" (${created._id})`)
  }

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
