import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-08-13',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const SLUG = 'ai-marketing-workflow-automation-solutions'

function block(key: string, text: string) {
  return [{
    _type: 'block', _key: key, style: 'normal', markDefs: [],
    children: [{ _type: 'span', _key: `${key}s`, marks: [], text }],
  }]
}

function blocks(items: { key: string; text: string }[]) {
  return items.map(({ key, text }) => ({
    _type: 'block', _key: key, style: 'normal', markDefs: [],
    children: [{ _type: 'span', _key: `${key}s`, marks: [], text }],
  }))
}

const CHECK = 'M5 12.5l4.5 4.5L19 7.5'

async function main() {
  // ── 1. Find existing page ─────────────────────────────────────
  const existing = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{ _id }`,
    { slug: SLUG },
  )
  if (existing) {
    console.log(`Workflow Automation page found (${existing._id}), will patch in place...`)
  }

  // ── 2. Build pageBuilder sections ─────────────────────────────
  const pageBuilder = [
    // 1. heroSection — white bg, eyebrow pill, blue highlight, banner image
    {
      _type: 'heroSection',
      _key: 'hero01',
      eyebrowText: 'AI & Automation Services',
      headline: 'Transforming Workflows with Intelligent AI & Automation Solutions',
      headlineHighlights: ['Intelligent AI & Automation'],
      subheadline: 'We build AI-powered automation solutions that streamline workflows, reduce manual effort, improve efficiency, and help businesses scale operations with smarter decision-making.',
      ctaText: 'Get a Quote',
      ctaLink: '/contact-search-performance-marketing-agency',
      heroBackground: 'white',
    },
    // 2. textImageSection — Who We Are (gray bg, image right)
    {
      _type: 'textImageSection',
      _key: 'text01',
      eyebrow: 'Who we are',
      heading: 'Smart & Scalable AI and Automation Solutions in India',
      bodyText: blocks([
        { key: 'b1a', text: "At High Horse, we don't just implement AI, we build intelligent systems that automate processes and drive efficiency. As a leading AI and automation company in India, we help startups, growing businesses, and enterprises streamline operations, reduce manual effort, and scale faster with smart technology." },
        { key: 'b1b', text: 'Our approach combines strategy, data, and advanced automation tools to create solutions that work seamlessly within your workflows. From business process automation to AI-driven decision systems, we build solutions that not only improve efficiency but also deliver measurable performance and long-term impact.' },
      ]),
      imagePosition: 'right',
    },
    // 3. cardGridSection — Why AI (white bg, split header, 2 paragraphs, 8 check cards)
    {
      _type: 'cardGridSection',
      _key: 'cards00',
      eyebrow: 'Why it matters',
      heading: 'Why AI & Automation Are Changing the Way Businesses Operate',
      headerLayout: 'split',
      subtextParagraphs: [
        'Artificial Intelligence (AI) and automation work together to handle repetitive tasks, analyze data, and support faster decision-making. Instead of relying on manual processes, businesses can use AI-driven systems to perform tasks more accurately, consistently, and at scale.',
        'Automation manages routine operations like data entry, workflows, and responses, while AI adds intelligence by learning patterns, predicting outcomes, and continuously improving performance over time. Adopting AI and automation helps businesses work smarter, respond faster, and scale efficiently in a competitive digital environment.',
      ],
      style: 'icon-grid',
      background: 'white',
      cards: [
        { _key: 'wm1', svgPath: CHECK, title: 'Reduces manual effort and operational workload' },
        { _key: 'wm2', svgPath: CHECK, title: 'Improves efficiency across daily business processes' },
        { _key: 'wm3', svgPath: CHECK, title: 'Minimizes human errors and increases accuracy' },
        { _key: 'wm4', svgPath: CHECK, title: 'Speeds up decision-making with real-time data insights' },
        { _key: 'wm5', svgPath: CHECK, title: 'Enhances customer experience through faster responses' },
        { _key: 'wm6', svgPath: CHECK, title: 'Lowers operational costs over time' },
        { _key: 'wm7', svgPath: CHECK, title: 'Enables scalable growth without increasing complexity' },
        { _key: 'wm8', svgPath: CHECK, title: 'Improves productivity across teams and departments' },
      ],
    },
    // 4. cardGridSection — What We Build (gray bg, split header, 9 icon cards)
    {
      _type: 'cardGridSection',
      _key: 'cards01',
      eyebrow: 'What we build',
      heading: 'Smart Automation Solutions Built to Scale Your Business Faster',
      subtext: 'High Horse combines AI and automation to streamline operations, reduce manual work, improve efficiency, and help businesses scale faster with smarter systems.',
      headerLayout: 'split',
      style: 'icon-grid',
      cards: [
        { _key: 'c1', svgPath: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6', title: 'Backend Automation', description: 'We automate backend systems, data processing, and integrations to reduce manual work, improve accuracy, and ensure seamless, efficient operations across business systems.' },
        { _key: 'c2', svgPath: 'M4 5h16v11H9l-5 4z M8 10h.01 M12 10h.01 M16 10h.01', title: 'AI-Powered Chatbots', description: 'We build intelligent chatbots that handle customer queries, provide instant responses, and improve engagement while reducing dependency on manual support teams.' },
        { _key: 'c3', svgPath: 'M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z M3 7.5L12 12l9-4.5 M12 12v9', title: 'Inventory Management Automation', description: 'We automate inventory tracking, stock updates, and alerts to ensure accurate availability, reduce errors, and streamline overall inventory management processes efficiently.' },
        { _key: 'c4', svgPath: 'M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a1.5 1.5 0 1 0 0-.01 M17 19a1.5 1.5 0 1 0 0-.01', title: 'Shipping & Order Automation', description: 'We automate order processing, shipping workflows, and tracking updates, ensuring faster fulfillment, fewer errors, and a smoother customer delivery experience.' },
        { _key: 'c5', svgPath: 'M4 4h6v6H4z M14 14h6v6h-6z M7 10v4a3 3 0 0 0 3 3h4 M17 14v-4a3 3 0 0 0-3-3h-4', title: 'Workflow Automation', description: 'We streamline workflows by connecting tools and systems, improving task execution speed, reducing manual effort, and enhancing productivity across operations.' },
        { _key: 'c6', svgPath: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.5a3.5 3.5 0 0 1 0 6.5 M18 14.5a6.5 6.5 0 0 1 3.5 5.5', title: 'CRM & Sales Automation', description: 'We automate lead management, follow-ups, and customer interactions to improve sales efficiency, reduce response time, and increase conversion rates consistently.' },
        { _key: 'c7', svgPath: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z', title: 'Business Process Automation', description: 'We optimize and automate core business processes, helping reduce operational costs, eliminate repetitive tasks, and improve overall efficiency across departments.' },
        { _key: 'c8', svgPath: 'M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4 M18 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z', title: 'AI-Driven Content Automation', description: 'We use AI to generate, optimize, and scale content creation, ensuring consistent quality, faster production, and better engagement across digital platforms.' },
        { _key: 'c9', svgPath: 'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z M15.5 8.5a5 5 0 0 1 0 7 M18.5 6a8.5 8.5 0 0 1 0 12', title: 'AI-Driven Ads Optimization', description: 'We leverage AI to optimize ad campaigns, targeting, and performance, helping improve ROI, reduce ad spend waste, and maximize overall marketing results.' },
      ],
    },
    // 5. ctaSection — CTA Band (blue variant)
    {
      _type: 'ctaSection',
      _key: 'cta01',
      heading: 'Ready to Replace Manual Effort with Smart Automation?',
      bodyText: block('b2', 'We help you streamline operations, automate repetitive tasks, and build systems that improve productivity and support long-term growth.'),
      ctaText: 'Automate Your Workflow',
      ctaLink: '/contact-search-performance-marketing-agency',
      variant: 'blue',
    },
    // 6. processStepsSection — How We Work (split header, unified container, 5 steps)
    {
      _type: 'processStepsSection',
      _key: 'process01',
      eyebrow: 'How we work',
      heading: 'How We Make Automation Work for Your Business',
      subtext: "Automation only delivers results when it's aligned with how your business actually operates. We don't just implement tools, we build systems that simplify processes, remove inefficiencies, and support long-term growth.",
      headerLayout: 'split',
      containerStyle: 'unified',
      steps: [
        { _key: 'p1', stepTitle: 'Understand Your Current Workflow', stepDescription: 'We analyze your existing processes, tools, and bottlenecks to identify where automation can create the most impact.' },
        { _key: 'p2', stepTitle: 'Identify Automation Opportunities', stepDescription: 'We map repetitive tasks, manual dependencies, and gaps to define what should be automated for better efficiency and performance.' },
        { _key: 'p3', stepTitle: 'Design the Automation Strategy', stepDescription: 'We create a clear plan, selecting the right tools and structuring workflows that align with your business goals and operations.' },
        { _key: 'p4', stepTitle: 'Build & Integrate Systems', stepDescription: 'We implement automation across your tools, ensuring seamless integration between platforms like CRM, marketing systems, and operations.' },
        { _key: 'p5', stepTitle: 'Test, Optimize & Scale', stepDescription: 'We continuously monitor performance, refine workflows, and scale automation systems to improve efficiency, accuracy, and long-term business outcomes.' },
      ],
    },
    // 7. cardGridSection — Why Choose Us (dark bg, numbered cards)
    {
      _type: 'cardGridSection',
      _key: 'cards02',
      eyebrow: 'Why choose us',
      heading: 'Chosen for the Way We Think, Not Just the Tools We Use',
      subtext: 'Choosing the right AI and automation partner directly impacts how efficiently your business operates and scales. Businesses trust us because we combine strategy, technology, and practical implementation to deliver automation that actually works and drives measurable outcomes.',
      headerLayout: 'split',
      style: 'dark',
      darkCardStyle: 'numbered',
      cards: [
        { _key: 'n1', title: 'We follow a strategy-first approach, ensuring every automation solution aligns with your business goals and operational needs' },
        { _key: 'n2', title: 'Build systems based on real workflows, optimizing processes to improve efficiency and reduce manual effort' },
        { _key: 'n3', title: 'Create scalable automation solutions that adapt across tools, platforms, and growing business requirements' },
        { _key: 'n4', title: 'Deliver solutions quickly without compromising quality, ensuring reliable performance and smooth implementation' },
        { _key: 'n5', title: 'Maintain clear, consistent communication, working closely with your team throughout the automation journey' },
        { _key: 'n6', title: 'Design automation systems that reduce costs, improve productivity, and support long-term business growth' },
      ],
    },
    // 8. cardGridSection — Industries (white bg, split header, 7 icon cards)
    {
      _type: 'cardGridSection',
      _key: 'cards03',
      eyebrow: 'Industries',
      heading: 'Industries We Transform with AI & Automation Solutions',
      subtext: 'We build tailored AI and automation systems across industries, ensuring each solution improves efficiency, reduces manual effort, and supports scalable growth.',
      headerLayout: 'split',
      style: 'icon-grid',
      background: 'white',
      cards: [
        { _key: 'ind1', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7', title: 'eCommerce & Retail', description: 'We automate inventory, order processing, customer interactions, and marketing workflows to improve efficiency, reduce errors, and increase overall sales performance.' },
        { _key: 'ind2', svgPath: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 9v5 M9.5 11.5h5', title: 'Healthcare & Medical', description: 'We automate patient workflows, appointment systems, and data management to improve efficiency, reduce manual tasks, and enhance overall healthcare service delivery.' },
        { _key: 'ind3', svgPath: 'M3 11l9-7 9 7 M5 9.5V20h14V9.5 M10 20v-5h4v5', title: 'Real Estate', description: 'We automate lead management, follow-ups, and property workflows, helping businesses respond faster, manage inquiries efficiently, and improve conversion rates.' },
        { _key: 'ind4', svgPath: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5', title: 'Education & EdTech', description: 'We automate enrollment, communication, and learning workflows, creating efficient systems that improve student engagement and streamline administrative operations.' },
        { _key: 'ind5', svgPath: 'M7 17a4 4 0 0 1-.6-8A6 6 0 0 1 18 8a4.5 4.5 0 0 1-1 9z', title: 'SaaS & Technology', description: 'We build AI-driven automation for product workflows, user onboarding, and data processes, improving efficiency, scalability, and overall system performance.' },
        { _key: 'ind6', svgPath: 'M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a1.5 1.5 0 1 0 0-.01 M17 19a1.5 1.5 0 1 0 0-.01', title: 'Logistics & Supply Chain', description: 'We automate tracking, inventory, and operational workflows to improve visibility, reduce delays, and streamline complex logistics processes effectively.' },
        { _key: 'ind7', svgPath: 'M3 10l9-6 9 6 M5 10v8 M9.5 10v8 M14.5 10v8 M19 10v8 M3 20h18', title: 'Finance & Consulting', description: 'We automate data processing, reporting, and client workflows, improving accuracy, reducing manual effort, and enabling faster, smarter decision-making.' },
      ],
    },
  ]

  // ── 3. Patch or create ────────────────────────────────────────
  const sharedFields = {
    slug: { _type: 'slug', current: SLUG },
    section: 'experience-systems',
    summary: 'AI-powered automation solutions that streamline workflows, reduce manual effort, and help businesses scale operations with smarter decision-making',
    accentStyle: 'brand',
    pageBuilder,
    faqEyebrow: 'Before you ask',
    faqHeading: 'Frequently Asked Questions',
    faqBackground: 'default',
  }

  let docId: string
  if (existing) {
    await client.patch(existing._id).set(sharedFields).commit()
    docId = existing._id
    console.log(`✓ Patched Workflow Automation page: ${docId} (title, slug, SEO preserved)`)
  } else {
    const doc = await client.create({ _type: 'servicePage', title: 'Workflow Automation', ...sharedFields })
    docId = doc._id
    console.log(`✓ Created Workflow Automation page: ${docId}`)
  }

  // ── 4. Update or create FAQ documents ─────────────────────────
  const faqData = [
    { question: 'What processes can be automated in a business?', answer: 'Tasks like data entry, customer support, marketing, inventory, CRM, and reporting can all be automated effectively.' },
    { question: 'Is AI automation suitable for small businesses?', answer: 'Yes, even small businesses can benefit by saving time, reducing costs, and improving overall productivity with automation.' },
    { question: 'How much does AI and automation implementation cost?', answer: 'Costs vary depending on complexity, tools, and workflows, but it usually provides long-term savings by reducing manual operations.' },
    { question: 'How long does it take to implement automation?', answer: 'Simple automations can be done quickly, while complex systems may take weeks depending on integrations and requirements.' },
  ]

  const existingFaqs = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0].relatedFaqs[]->{ _id, question }`,
    { slug: SLUG },
  )

  let faqIds: string[] = []

  if (existingFaqs && existingFaqs.length > 0) {
    for (let i = 0; i < existingFaqs.length && i < faqData.length; i++) {
      await client.patch(existingFaqs[i]._id).set({
        question: faqData[i].question,
        answer: [{
          _type: 'block', _key: `ans${i}`, style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: `sp${i}`, marks: [], text: faqData[i].answer }],
        }],
      }).commit()
      faqIds.push(existingFaqs[i]._id)
      console.log(`  ✓ Patched FAQ ${i + 1}: "${faqData[i].question}"`)
    }
    for (let i = existingFaqs.length; i < faqData.length; i++) {
      const faq = await client.create({
        _type: 'faq',
        question: faqData[i].question,
        answer: [{
          _type: 'block', _key: `ans${i}`, style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: `sp${i}`, marks: [], text: faqData[i].answer }],
        }],
        category: 'general',
        relatedPages: [{ _type: 'reference', _ref: docId, _key: docId.replace('drafts.', '') }],
        order: i + 1,
      })
      faqIds.push(faq._id)
      console.log(`  ✓ Created FAQ ${i + 1}: "${faqData[i].question}"`)
    }
  } else {
    for (let i = 0; i < faqData.length; i++) {
      const faq = await client.create({
        _type: 'faq',
        question: faqData[i].question,
        answer: [{
          _type: 'block', _key: `ans${i}`, style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: `sp${i}`, marks: [], text: faqData[i].answer }],
        }],
        category: 'general',
        relatedPages: [{ _type: 'reference', _ref: docId, _key: docId.replace('drafts.', '') }],
        order: i + 1,
      })
      faqIds.push(faq._id)
      console.log(`  ✓ Created FAQ ${i + 1}: "${faqData[i].question}"`)
    }
  }

  if (faqIds.length > 0) {
    const faqRefs = faqIds.map((id) => ({ _type: 'reference', _ref: id, _key: id.replace('drafts.', '') }))
    await client.patch(docId).set({ relatedFaqs: faqRefs }).commit()
    console.log(`✓ Linked ${faqIds.length} FAQs to Workflow Automation page`)
  }

  // ── 5. Verify ─────────────────────────────────────────────────
  const verify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      title,
      "sections": count(pageBuilder),
      "faqs": count(relatedFaqs),
    }`,
    { slug: SLUG },
  )
  console.log(`\n✓ ${verify.title}: ${verify.sections} sections, ${verify.faqs} FAQs`)
  console.log('\nDone. Fields to fill in Sanity Studio:')
  console.log('  - Hero: upload banner image (heroImage)')
  console.log('  - Who We Are: upload section image (textImageSection image)')
  console.log('  - SEO: metaTitle, metaDescription (if not already set)')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
