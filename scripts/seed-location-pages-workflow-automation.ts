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

const WHY_IMAGE_REF = 'image-db9cdedbd84884dac0a6ff73f93c01e9059f8f86-1024x768-webp'
const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const WORKFLOW_SERVICE_CARDS = [
  { title: 'Backend Automation', description: 'We automate backend systems, data processing and integrations, reducing manual work and supporting smoother operations.', svgPath: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 2.5v3 M12 18.5v3 M4.2 6.2l2.1 2.1 M17.7 15.7l2.1 2.1 M2.5 12h3 M18.5 12h3 M4.2 17.8l2.1-2.1 M17.7 8.3l2.1-2.1', featured: true },
  { title: 'AI-Powered Chatbots', description: 'We build AI-powered chatbots to handle customer queries, provide faster responses and support customer engagement.', svgPath: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', featured: false },
  { title: 'Inventory Management Automation', description: 'We automate inventory tracking, stock updates and alerts, helping teams maintain accurate availability information.', svgPath: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12', featured: false },
  { title: 'Shipping & Order Automation', description: 'We automate order processing, shipping workflows and tracking updates, supporting coordinated fulfilment and customer updates.', svgPath: 'M1 3h15v13H1z M16 8h4l3 3v5h-7V8z M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', featured: false },
  { title: 'Workflow Automation', description: 'We connect tools and systems to streamline task execution, reduce repeated work and improve coordination.', svgPath: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6 M15 3h6v6 M10 14L21 3', featured: false },
  { title: 'CRM & Sales Automation', description: 'We automate lead management, follow-ups and customer interactions, helping sales teams organize enquiries and respond consistently.', svgPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75', featured: false },
  { title: 'Business Process Automation', description: 'We review and automate suitable business processes, aiming to reduce repetitive tasks and simplify handovers.', svgPath: 'M4 4h16v16H4z M4 10h16 M10 4v16', featured: false },
  { title: 'AI-Driven Content Automation', description: 'We use AI-supported workflows to generate, organize and optimize content efficiently, with human review and brand guidelines.', svgPath: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z', featured: false },
  { title: 'AI-Driven Ads Optimization', description: 'We use AI-supported processes to review campaign data, targeting and performance signals for informed optimization decisions.', svgPath: 'M18 20V10 M12 20V4 M6 20v-6', featured: false },
]

const WORKFLOW_INDUSTRIES = [
  'eCommerce & Retail',
  'Healthcare & Medical',
  'Real Estate',
  'Education & EdTech',
  'SaaS & Technology',
  'Logistics & Supply Chain',
  'Finance & Consulting',
]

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
    service: 'Workflow Automation',
    location: L,
    slug: { _type: 'slug', current: cfg.slug },
    seo: {
      _type: 'seo',
      metaTitle: cfg.metaTitle,
      metaDescription: cfg.metaDescription,
    },

    heroEyebrow: `Workflow Automation in ${L}`,
    heroHeadline: `Transform Your Workflows with Intelligent AI & Automation Solutions in ${L}`,
    heroHighlight: 'Intelligent AI & Automation',
    heroParagraphs: [
      `Manual, repetitive work can take time away from customer service, sales and business development. High Horse builds AI-powered automation solutions for businesses in ${L} to streamline workflows, reduce manual effort, improve efficiency and support smarter decision-making.`,
      `From connecting business systems to automating customer interactions, we plan solutions around the way your team works. The goal is to create useful workflows that fit your operations in ${L}, rather than adding technology without a clear business purpose.`,
    ],
    heroPoints: [
      'Reduce Manual Effort and Operational Workload',
      'Improve Efficiency Across Business Processes',
      'Support Scalable Growth Without Increasing Complexity',
    ],
    heroCtaText: 'Book a Strategy Call',
    heroPhoneCtaText: 'Talk to Our Automation Team',
    heroPhoneNumber: '+918287194831',
    formButtonText: 'Book a Strategy Call',

    whyEyebrow: 'Why Workflow Automation',
    whyHeading: `Why AI & Automation Are Changing the Way Businesses Operate in ${L}`,
    whyParagraphs: [
      `AI and automation can help businesses in ${L} handle repetitive tasks, organize information and support faster decisions. Automation manages routine activities such as data entry, workflow handovers and responses, while AI can analyze patterns and support tasks that involve interpreting information.`,
      `High Horse helps startups, growing businesses and enterprises serving ${L} streamline operations through business process automation and AI-supported systems. Our approach combines strategy, data and automation tools to build workflows that fit existing business processes.`,
    ],
    whyImage: {
      _type: 'image',
      asset: { _type: 'reference', _ref: WHY_IMAGE_REF },
    },

    processEyebrow: 'Our Automation Process',
    processHeading: `How We Make Automation Work for Your Business in ${L}`,
    processSubtext: `Automation is useful when it fits the way a business operates. High Horse's process focuses on understanding existing workflows, identifying suitable opportunities and implementing systems that support long-term business needs in ${L}.`,
    processSteps: [
      { _key: 'step0', title: `Understand Your Current Workflow in ${L}`, body: `We analyze the existing processes, tools and bottlenecks used by your business in ${L}. This helps identify where manual work is taking time and where automation may create practical value.` },
      { _key: 'step1', title: `Identify Automation Opportunities for Your ${L} Business`, body: 'We map repetitive tasks, manual dependencies and process gaps to decide what may be automated. We also identify tasks that require human approval, judgment or review.' },
      { _key: 'step2', title: `Design the Automation Strategy for ${L}`, body: `We create a plan that selects suitable tools and structures workflows around your business goals and operations in ${L}. The plan considers integrations, data requirements, access permissions and expected outcomes.` },
      { _key: 'step3', title: `Build & Integrate Systems for Your ${L} Workflows`, body: `We implement automation across relevant tools and systems, aiming for smooth integrations between platforms such as CRM, marketing systems and business operations used by your team in ${L}.` },
      { _key: 'step4', title: `Test, Optimize & Scale Automation for Your ${L} Business`, body: `We test workflows, review performance and refine the setup to improve efficiency and accuracy. As your business in ${L} changes, workflows can be reviewed and scaled according to new requirements.` },
    ],

    choiceEyebrow: 'Why Choose Us',
    choiceHeading: `Chosen for the Way We Think, Not Just the Tools We Use — Workflow Automation in ${L}`,
    choiceSubtext: `Choosing an AI and automation partner can affect how efficiently your business operates. High Horse's approach emphasizes strategy, practical implementation and systems built around real workflows for businesses in ${L}.`,
    differentiators: [
      `Strategy-First Approach for ${L}: Align automation solutions with business goals and operational requirements.`,
      'Built Around Real Workflows: Review existing processes before deciding what to automate.',
      'Scalable Automation Systems: Plan workflows that can adapt across tools, platforms and changing business requirements.',
      `Practical Implementation: Focus on reliable implementation and testing for the processes used by your business in ${L}.`,
      `Clear Communication: Work with your team throughout the automation project in ${L}.`,
      `Long-Term Business Support: Design systems intended to reduce repetitive work, support productivity and contribute to sustainable operations in ${L}.`,
    ],
    projectShowcases: [
      {
        _key: 'proj1',
        title: 'US Moving Company',
        image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
        alt: `Google Search Console performance – workflow automation growth in ${L}`,
      },
      {
        _key: 'proj2',
        title: 'Electronic Brand',
        image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
        alt: `Google Search Console organic impressions – workflow automation results in ${L}`,
      },
    ],

    servicesHeading: `Smart Automation Solutions Built to Scale Your Business in ${L}`,
    servicesSubtext: `High Horse combines AI and automation to streamline operations, reduce manual work and improve efficiency. Our automation services for businesses in ${L} include:`,
    serviceCards: WORKFLOW_SERVICE_CARDS.map((c, i) => ({
      _key: `svc${i}`,
      title: `${c.title} for Businesses in ${L}`,
      description: c.description.replace(/\.$/, ` for businesses in ${L}.`),
      svgPath: c.svgPath,
      featured: c.featured,
    })),

    industriesEyebrow: 'Industries we serve',
    industriesHeading: 'Search and digital growth work across industries.',
    industriesParagraphs: [
      `High Horse builds tailored AI and automation systems across industries. The workflow should reflect the processes, customer needs and operational requirements of each business serving ${L}.`,
    ],
    industries: WORKFLOW_INDUSTRIES,

    faqHeading: `Frequently Asked Questions About Workflow Automation in ${L}`,
    faqs: [
      { _key: 'faq1', question: `What processes can be automated in a business in ${L}?`, answer: `Businesses in ${L} may be able to automate data entry, customer support, marketing workflows, inventory updates, CRM activities, order processing and reporting. Suitable tasks depend on existing systems, process rules and the need for human approval.` },
      { _key: 'faq2', question: `Is AI automation suitable for small businesses in ${L}?`, answer: `Yes. Small businesses in ${L} may use automation to reduce repetitive work, organize enquiries, send reminders and improve productivity. A practical starting point is a clearly defined task that takes time and follows a repeatable process.` },
      { _key: 'faq3', question: `How much does AI and workflow automation cost for a business in ${L}?`, answer: `The cost depends on workflow complexity, tools involved, integrations, data requirements and implementation scope. High Horse's source page does not publish a fixed price for businesses in ${L}. A project assessment is needed to define requirements and estimate the cost.` },
      { _key: 'faq4', question: `How long does it take to implement workflow automation in ${L}?`, answer: `Simple automations may be implemented relatively quickly, while complex systems can take weeks depending on integrations and requirements. The timeline for a business in ${L} depends on process complexity, system access, testing and approvals.` },
      { _key: 'faq5', question: `Can High Horse connect the existing CRM and business tools used by my company in ${L}?`, answer: `High Horse's service page describes building and integrating systems across tools such as CRM, marketing systems and operations platforms. Exact integrations for a business in ${L} should be confirmed after reviewing the tools, APIs, permissions and technical requirements.` },
      { _key: 'faq6', question: `Will AI chatbots handle customer queries for businesses in ${L}?`, answer: `High Horse offers AI-powered chatbot solutions designed to handle customer queries and provide responses. For a business in ${L}, the scope should define which questions can be answered automatically, when a query should be passed to a person and how responses will be reviewed.` },
      { _key: 'faq7', question: `Can workflow automation help manage leads and follow-ups in ${L}?`, answer: `Yes. CRM and sales automation is one of the services listed by High Horse. For businesses in ${L}, suitable workflows can help organize incoming leads, assign enquiries and support follow-up processes. Outcomes depend on lead quality, response rules and the sales process.` },
      { _key: 'faq8', question: `Is it possible to automate inventory, shipping and order updates for a business in ${L}?`, answer: `High Horse lists inventory management automation and shipping and order automation as services. Businesses in ${L} can assess whether stock updates, order processing, shipping workflows and tracking notifications can be connected to their existing systems.` },
      { _key: 'faq9', question: `How does High Horse make sure automation works correctly for a business in ${L}?`, answer: `High Horse's stated process includes understanding workflows, identifying opportunities, designing a strategy, building and integrating systems, and testing and optimizing them. For a business in ${L}, testing should include realistic scenarios, error handling, access controls and human review where needed.` },
    ],
  }
}

const pages: PageConfig[] = [
  {
    location: 'Rajouri Garden, Delhi',
    slug: 'workflow-automation-rajouri-garden-delhi',
    metaTitle: 'Workflow Automation Services in Rajouri Garden, Delhi | High Horse',
    metaDescription: 'Automate repetitive business tasks in Rajouri Garden, Delhi with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Delhi',
    slug: 'workflow-automation-delhi',
    metaTitle: 'Workflow Automation Services in Delhi | High Horse',
    metaDescription: 'Automate repetitive business tasks in Delhi with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Greater Noida',
    slug: 'workflow-automation-greater-noida',
    metaTitle: 'Workflow Automation Services in Greater Noida | High Horse',
    metaDescription: 'Automate repetitive business tasks in Greater Noida with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Ghaziabad',
    slug: 'workflow-automation-ghaziabad',
    metaTitle: 'Workflow Automation Services in Ghaziabad | High Horse',
    metaDescription: 'Automate repetitive business tasks in Ghaziabad with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Faridabad',
    slug: 'workflow-automation-faridabad',
    metaTitle: 'Workflow Automation Services in Faridabad | High Horse',
    metaDescription: 'Automate repetitive business tasks in Faridabad with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Gurugram',
    slug: 'workflow-automation-gurugram',
    metaTitle: 'Workflow Automation Services in Gurugram | High Horse',
    metaDescription: 'Automate repetitive business tasks in Gurugram with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
  },
  {
    location: 'Noida',
    slug: 'workflow-automation-noida',
    metaTitle: 'Workflow Automation Services in Noida | High Horse',
    metaDescription: 'Automate repetitive business tasks in Noida with High Horse. Explore AI chatbots, CRM, inventory, order, backend and business workflow automation.',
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

  console.log('\n7 Workflow Automation location pages seeded.')

  // Verify images are present on all 7 pages
  console.log('\nVerifying image slots...')
  for (const cfg of pages) {
    const page = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{
        "whyImage": defined(whyImage.asset._ref),
        "showcase1": defined(projectShowcases[0].image.asset._ref),
        "showcase2": defined(projectShowcases[1].image.asset._ref)
      }`,
      { slug: cfg.slug },
    )
    const allImages = page?.whyImage && page?.showcase1 && page?.showcase2
    console.log(`  ${cfg.location}: whyImage=${page?.whyImage}, showcase1=${page?.showcase1}, showcase2=${page?.showcase2} ${allImages ? '✓' : '✗ MISSING'}`)
  }

  console.log('\nOfficial URLs:')
  for (const cfg of pages) {
    console.log(`https://www.highhorse.in/${cfg.slug}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
