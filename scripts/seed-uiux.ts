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

const SLUG = 'conversion-focused-ui-ux-design-for-websites'
const CONTACT = '/contact-search-performance-marketing-agency'

function blocks(items: { key: string; text: string }[]) {
  return items.map(({ key, text }) => ({
    _type: 'block', _key: key, style: 'normal', markDefs: [],
    children: [{ _type: 'span', _key: `${key}s`, marks: [], text }],
  }))
}

async function main() {
  // ── 1. Preserve existing images ───────────────────────────────
  const existing = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id,
      "heroImage": pageBuilder[_type == "heroSection"][0].heroImage,
      "splitImage": pageBuilder[_type == "textImageSection" && imagePosition == "right"][0].image,
      "portfolioImages": pageBuilder[_type == "portfolioShowcaseSection"][0].items[]{_key, image}
    }`,
    { slug: SLUG },
  )
  if (existing) {
    console.log(`UI/UX page exists (${existing._id}), will patch.`)
  }

  // ── 2. Build pageBuilder sections (matches .dc.html UI) ───────
  const portfolioItems = [
    {
      _key: 'ps1',
      tag: 'Responsive Website',
      title: 'Powdertek',
      description: '3D facade visualisation & mockups, interactive shade exploration (wood effects & solid shades), smooth motion design & micro-animations.',
    },
    {
      _key: 'ps2',
      tag: 'Brand + Web + Growth',
      title: 'Party Rack India',
      description: 'For Party Rack India, we built everything from the ground up — strategy, brand, catalog, website, automation, and growth infrastructure. A structured 90–120 day roadmap. No guesswork. No patchwork.',
    },
  ]

  // Restore portfolio images if they exist
  if (existing?.portfolioImages?.length) {
    for (const pi of existing.portfolioImages) {
      const match = portfolioItems.find(p => p._key === pi._key)
      if (match && pi.image) {
        ;(match as any).image = pi.image
      }
    }
  }

  const pageBuilder = [

    // 1. HERO — white bg, eyebrow pill, blue-highlighted headline, wide banner
    {
      _type: 'heroSection',
      _key: 'hero01',
      eyebrowText: 'UI/UX Design Services',
      eyebrowDotColor: 'orange',
      heroBackground: 'white',
      headline: 'Design that makes your users stay, trust your brand, and take action',
      headlineHighlights: ['take action'],
      subheadline: "If your website or app isn't converting, the issue is rarely traffic—it's the experience. We design UI/UX that goes beyond aesthetics, helping businesses across India guide users, build trust, and drive meaningful actions. Great design doesn't just look good it creates clarity, comfort, and confidence to convert.",
      ctaText: "Let's Fix Your UI/UX",
      ctaLink: CONTACT,
      ...(existing?.heroImage ? { heroImage: existing.heroImage } : {}),
    },

    // 2. WHO WE ARE — gray bg, text + image right, no bullets
    {
      _type: 'textImageSection',
      _key: 'text01',
      eyebrow: 'Who we are',
      heading: 'Creative & User-Friendly UI/UX Agency in India',
      bodyText: blocks([
        { key: 'b1a', text: "At High Horse, we don't just design interfaces—we design experiences that drive action. As a leading UI/UX design company in India, we help startups, growing businesses, and established brands build digital experiences that are clean, intuitive, and built for conversions." },
        { key: 'b1b', text: 'Our approach combines research, strategy, and creativity to ensure every user interaction feels effortless. From websites to mobile apps, we design interfaces that not only look modern but also guide users naturally toward taking action.' },
      ]),
      imagePosition: 'right',
      ...(existing?.splitImage ? { image: existing.splitImage } : {}),
    },

    // 3. THE PROBLEM — gray bg, compact challenge grid, inline CTA, amber badges, closing text
    {
      _type: 'challengeGridSection',
      _key: 'challenges01',
      eyebrow: 'The problem',
      heading: 'The Real Challenges You Are Facing Because of a Bad UI/UX Agency You Hired',
      subtext: "A poor UI/UX design doesn't just affect aesthetics—it directly impacts your revenue and growth. Here's what might be going wrong:",
      headerLayout: 'inline-cta',
      cardStyle: 'compact',
      background: 'white',
      ctaText: "Let's Fix Your UI/UX",
      ctaLink: CONTACT,
      challenges: [
        'Users are visiting your website but leaving within seconds',
        'Your bounce rate is high and conversions are low',
        'Navigation feels confusing or overwhelming',
        'Your website looks outdated compared to competitors',
        'Mobile experience is inconsistent or frustrating',
        "Users don't trust your platform enough to take action",
      ],
      cardColors: ['amber', 'amber', 'amber', 'amber', 'amber', 'amber'],
      closingText: "If any of these sound familiar, the problem isn't your product—it's how users experience it.",
    },

    // 4. WHAT WE DELIVER — white bg, 7 icon-grid cards, split header
    {
      _type: 'cardGridSection',
      _key: 'cards01',
      eyebrow: 'What we deliver',
      heading: 'What We Deliver as a UI/UX Industry Expert',
      subtext: 'We focus on building experiences that are not just visually appealing but strategically designed to perform.',
      style: 'icon-grid',
      headerLayout: 'split',
      cards: [
        { _key: 'c1', title: 'User Research & Behavior Analysis', description: 'We study user behavior, preferences, and pain points to design experiences that align with expectations and improve engagement and conversions.', svgPath: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.6-3.4 3.3-5.5 6.5-5.5 M15.5 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M21 21l-3.4-3.4' },
        { _key: 'c2', title: 'Wireframing & Prototyping', description: 'We create structured wireframes and interactive prototypes to visualize user journeys, test usability, and ensure a smooth experience before development begins.', svgPath: 'M3 4h18v16H3z M3 9h18 M9 9v11 M12 13h6 M12 16h4' },
        { _key: 'c3', title: 'Website UI/UX Design', description: 'We design modern, responsive websites focused on usability, clarity, and conversion, ensuring users navigate easily and take desired actions without confusion.', svgPath: 'M3 4h18v12H3z M7 20h10 M12 16v4 M7 8h6 M7 11h4' },
        { _key: 'c4', title: 'Mobile App UI/UX Design', description: 'We design intuitive mobile app interfaces that enhance usability, improve engagement, and deliver seamless experiences across Android and iOS devices.', svgPath: 'M7 2h10v20H7z M11 18h2' },
        { _key: 'c5', title: 'Dashboard & SaaS Interface Design', description: 'We simplify complex data into clean, user-friendly dashboards and SaaS interfaces, improving usability, accessibility, and decision-making for better user experiences.', svgPath: 'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z' },
        { _key: 'c6', title: 'UX Audit & Optimization', description: 'We analyze existing designs, identify usability issues, and optimize user journeys to improve performance, engagement, and overall conversion rates effectively.', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8 M8 10.5l2 2 3.5-3.5' },
        { _key: 'c7', title: 'Conversion-Focused Design Strategy', description: 'We design with a clear focus on conversions, aligning user experience with business goals to drive actions, generate leads, and increase revenue consistently.', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5' },
      ],
    },

    // 5. RESULTS — white bg, split stats layout, 8 stat cards
    {
      _type: 'statsSection',
      _key: 'stats01',
      eyebrow: 'Results',
      heading: 'Less Guesswork. More Measurable Impact.',
      bodyText: "Once the user experience was redefined, everything started working as it should. Users stayed longer, navigation felt effortless, and actions became intentional. The results weren't accidental they were a direct outcome of removing friction, simplifying journeys, and designing every interaction with clarity, purpose, and measurable impact.",
      layout: 'split',
      background: 'white',
      stats: [
        { _key: 'st1', value: '150+', label: 'UI/UX projects successfully delivered' },
        { _key: 'st2', value: '5+ years', label: 'of experience in UI/UX design' },
        { _key: 'st3', value: '95%', label: 'client retention rate' },
        { _key: 'st4', value: '120+', label: 'websites redesigned for better performance' },
        { _key: 'st5', value: '70%', label: 'increase in mobile usability scores' },
        { _key: 'st6', value: '6+', label: 'industries served globally' },
        { _key: 'st7', value: '2X', label: 'faster user task completion after redesign' },
        { _key: 'st8', value: '3X', label: 'improvement in average session duration' },
      ],
    },

    // 6. PROCESS — unified container, split header, 5 steps
    {
      _type: 'cardGridSection',
      _key: 'process01',
      eyebrow: 'How we work',
      heading: 'What Do Our Creative Experts Do to Provide the Best UI/UX Services?',
      subtext: 'Our process is built to understand users, eliminate friction, and design seamless experiences that improve usability, engagement, and overall conversions.',
      headerLayout: 'split',
      cardContainerStyle: 'unified',
      columns: 5,
      cards: [
        { _key: 'p1', tag: 'Step 1', title: 'Understand Your Users', description: 'We deeply research user behavior, needs, and expectations to build meaningful, user-centered digital experiences.' },
        { _key: 'p2', tag: 'Step 2', title: 'Define the Experience Strategy', description: 'We map complete user journeys, identifying gaps and friction points to create smooth, conversion-focused experiences.' },
        { _key: 'p3', tag: 'Step 3', title: 'Wireframe & Prototype', description: 'We build structured wireframes and prototypes to visualize layout, flow, and functionality before final design execution.' },
        { _key: 'p4', tag: 'Step 4', title: 'Design with Purpose', description: 'We design clean, intuitive interfaces focused on usability, engagement, and guiding users toward meaningful actions.' },
        { _key: 'p5', tag: 'Step 5', title: 'Test & Optimize', description: 'We continuously test designs, gather feedback, and optimize experiences to improve usability, performance, and overall results.' },
      ],
    },

    // 7. PORTFOLIO — gray bg, split header, 2 showcase items
    {
      _type: 'portfolioShowcaseSection',
      _key: 'showcase01',
      eyebrow: 'Our work',
      heading: 'Where Ideas Turned Into High-Performing Experiences',
      subtext: "We've worked with brands across industries to transform their digital presence through UI/UX design. Our portfolio includes:",
      headerLayout: 'split',
      background: 'white',
      items: portfolioItems,
    },

    // 8. WHY CHOOSE US — dark bg, numbered cards, 6 items
    {
      _type: 'cardGridSection',
      _key: 'cards02',
      eyebrow: 'Why choose us',
      heading: 'Chosen for the Way We Think, Not Just Design',
      subtext: 'Choosing the right UI/UX partner directly impacts how users experience your brand and take action. Businesses trust us because we combine strategy, design clarity, and user understanding to deliver measurable, growth-focused outcomes.',
      style: 'dark',
      darkCardStyle: 'numbered',
      headerLayout: 'split',
      cards: [
        { _key: 'dk1', description: 'We follow a strategy-first approach, ensuring every design decision supports business goals and user experience.' },
        { _key: 'dk2', description: 'Design based on real user behavior, optimizing every interaction to improve engagement and drive conversions.' },
        { _key: 'dk3', description: 'Create clean, modern interfaces that are scalable, consistent, and adaptable across different platforms and devices.' },
        { _key: 'dk4', description: 'Deliver projects quickly without compromising quality, maintaining strong attention to every design detail.' },
        { _key: 'dk5', description: 'Maintain clear, consistent communication, working closely with clients to ensure alignment throughout the entire design process.' },
        { _key: 'dk6', description: 'Design solutions that align perfectly with your business objectives.' },
      ],
    },

    // 9. INDUSTRIES — white bg, 7 icon-grid cards, split header
    {
      _type: 'cardGridSection',
      _key: 'cards03',
      eyebrow: 'Industries',
      heading: 'Industries for Which We Provide UI/UX Services',
      subtext: 'We design tailored UI/UX solutions across diverse industries, ensuring each experience aligns with user expectations, business goals, and industry-specific requirements.',
      style: 'icon-grid',
      headerLayout: 'split',
      background: 'white',
      cards: [
        { _key: 'i1', title: 'eCommerce & Retail', description: 'We design seamless shopping experiences that simplify navigation, build trust, and increase conversions across product pages, checkout flows, and mobile interfaces.', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7' },
        { _key: 'i2', title: 'Healthcare & Medical', description: 'We create user-friendly healthcare interfaces focused on clarity, accessibility, and trust, ensuring patients easily access information, services, and appointments without confusion.', svgPath: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 9v5 M9.5 11.5h5' },
        { _key: 'i3', title: 'Real Estate', description: 'We design intuitive platforms that showcase properties effectively, simplify search journeys, and help users explore, compare, and connect with ease.', svgPath: 'M3 11l9-7 9 7 M5 9.5V20h14V9.5 M10 20v-5h4v5' },
        { _key: 'i4', title: 'Education & EdTech', description: 'We build engaging learning experiences with clear navigation, interactive interfaces, and structured flows that improve usability and student engagement across digital platforms.', svgPath: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5' },
        { _key: 'i5', title: 'SaaS & Technology', description: 'We design scalable SaaS interfaces that simplify complex workflows, improve usability, and help users navigate features efficiently for better productivity and retention.', svgPath: 'M7 17a4 4 0 0 1-.6-8A6 6 0 0 1 18 8a4.5 4.5 0 0 1-1 9z' },
        { _key: 'i6', title: 'Logistics & Supply Chain', description: 'We create streamlined dashboards and systems that simplify operations, improve visibility, and help users manage logistics processes efficiently with minimal friction.', svgPath: 'M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a1.5 1.5 0 1 0 0-.01 M17 19a1.5 1.5 0 1 0 0-.01' },
        { _key: 'i7', title: 'Finance & Consulting', description: 'We design secure, user-friendly financial interfaces that build trust, simplify complex data, and help users make informed decisions confidently.', svgPath: 'M3 10l9-6 9 6 M5 10v8 M9.5 10v8 M14.5 10v8 M19 10v8 M3 20h18' },
      ],
    },
  ]

  // ── 3. Create or update the service page ───────────────────────
  const pageFields = {
    title: 'UI/UX',
    slug: { _type: 'slug', current: SLUG },
    section: 'experience-systems',
    summary: 'Conversion-focused UI/UX design that makes users stay, trust, and take action',
    accentStyle: 'brand',
    expertCtaLabel: "Let's Fix Your UI/UX",
    pageBuilder,
    faqEyebrow: 'Before you ask',
    faqHeading: 'Frequently Asked Questions',
    seo: {
      _type: 'seo',
      metaTitle: 'UI/UX Design Services | Boost Engagement & Conversions',
      metaDescription: 'Conversion-focused UI/UX design that builds trust, keeps users engaged, improves experiences, and turns website visitors into customers.',
    },
  }

  let doc: { _id: string }
  if (existing) {
    await client.patch(existing._id).set(pageFields).commit()
    doc = existing
    console.log(`✓ Patched UI/UX page: ${doc._id}`)
  } else {
    doc = await client.create({ _type: 'servicePage', ...pageFields })
    console.log(`✓ Created UI/UX page: ${doc._id}`)
  }

  // ── 4. Create / reuse FAQ documents (from UI reference) ────────
  const faqData = [
    {
      question: 'How much should I expect to invest in UI/UX design in India?',
      answer: "It depends on what you're building. A simple website costs far less than a full product experience. The real value comes from how well it performs.",
    },
    {
      question: 'How long does it actually take to design a proper user experience?',
      answer: "There's no fixed timeline. Smaller projects move fast, but detailed research, testing, and iterations usually take a few weeks to get right.",
    },
    {
      question: 'How do I know if my current website needs a UI/UX redesign?',
      answer: "If users drop off quickly, struggle to navigate, or don't convert, it's usually a sign your experience needs serious improvement.",
    },
    {
      question: 'Can UI/UX design really increase conversions and sales?',
      answer: 'Yes—when users understand where to go and what to do, they act faster. Better experience removes hesitation and improves overall performance.',
    },
  ]

  const faqIds: string[] = []
  for (let i = 0; i < faqData.length; i++) {
    const existingFaq = await client.fetch(
      `*[_type == "faq" && question == $q][0]{ _id }`,
      { q: faqData[i].question },
    )
    if (existingFaq) {
      faqIds.push(existingFaq._id)
      console.log(`  Found existing FAQ: "${faqData[i].question}"`)
      continue
    }
    const faq = await client.create({
      _type: 'faq',
      question: faqData[i].question,
      answer: [{
        _type: 'block', _key: `ans${i}`, style: 'normal', markDefs: [],
        children: [{ _type: 'span', _key: `sp${i}`, marks: [], text: faqData[i].answer }],
      }],
      category: 'pricing-process',
      relatedPages: [{ _type: 'reference', _ref: doc._id, _key: doc._id.replace('drafts.', '') }],
      order: i + 1,
    })
    faqIds.push(faq._id)
    console.log(`  ✓ FAQ ${i + 1}: "${faqData[i].question}"`)
  }

  const faqRefs = faqIds.map((id) => ({ _type: 'reference', _ref: id, _key: id.replace('drafts.', '') }))
  await client.patch(doc._id).set({ relatedFaqs: faqRefs }).commit()
  console.log(`✓ Linked ${faqIds.length} FAQs to UI/UX page`)

  // ── 5. Verify ─────────────────────────────────────────────────
  const verify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      title,
      "sections": count(pageBuilder),
      "faqs": count(relatedFaqs),
      "sectionTypes": pageBuilder[]._type
    }`,
    { slug: SLUG },
  )
  console.log(`\n✓ ${verify.title}: ${verify.sections} sections, ${verify.faqs} FAQs`)
  console.log(`  Types: ${verify.sectionTypes?.join(', ')}`)

  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
