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

const SLUG = 'retargeting-and-remarketing-ad-campaign-services'
const CONTACT = '/contact-search-performance-marketing-agency'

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

async function main() {
  // ── 1. Check for existing page (preserve images) ───────────────
  const existing = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id,
      "heroImage": pageBuilder[_type == "heroSection"][0].heroImage,
      "splitImage": pageBuilder[_type == "textImageSection" && imagePosition == "right"][0].image
    }`,
    { slug: SLUG },
  )
  if (existing) {
    console.log(`Retargeting page already exists (${existing._id}), will patch it.`)
  }

  // ── 2. Find or create Setmi case study ────────────────────────
  let setmiId: string
  const existingSetmi = await client.fetch(
    `*[_type == "caseStudy" && clientName == "Setmi"][0]{ _id }`,
  )
  if (existingSetmi) {
    setmiId = existingSetmi._id
    console.log(`Found existing Setmi case study: ${setmiId}`)
  } else {
    const setmiDoc = await client.create({
      _type: 'caseStudy',
      clientName: 'Setmi',
      slug: { _type: 'slug', current: 'setmi' },
      industry: 'B2B',
      summary: "Setmi's B2B Sales Boom: Powered by WhatsApp Retargeting Ads",
      displayOrder: 5,
      featured: false,
    })
    setmiId = setmiDoc._id
    console.log(`✓ Created Setmi case study: ${setmiId}`)
  }

  // ── 3. Build pageBuilder sections (matches .dc.html UI) ───────
  const pageBuilder = [

    // 1. HERO — white bg, eyebrow pill, blue-highlighted headline, wide banner
    {
      _type: 'heroSection',
      _key: 'hero01',
      eyebrowText: 'Retargeting Ads Services',
      eyebrowDotColor: 'orange',
      heroBackground: 'white',
      headline: "Retargeting Ads That Bring Back Visitors Who Didn't Convert",
      headlineHighlights: ["Visitors Who Didn't Convert"],
      subheadline: 'Reconnect with people who already showed interest in your business. Our retargeting ad campaigns are designed to re-engage visitors, recover lost leads, and turn missed opportunities into conversions.',
      ctaText: 'Start Your Campaign',
      ctaLink: CONTACT,
      ...(existing?.heroImage ? { heroImage: existing.heroImage } : {}),
    },

    // 2. WORK WITH AGENCY — text + image right, value-highlight bullets
    {
      _type: 'textImageSection',
      _key: 'text01',
      eyebrow: 'Real results',
      heading: 'Work With a Retargeting Ads Agency That Focuses on Conversions',
      bodyText: blocks([
        { key: 'b1a', text: "Most website visitors don't convert on their first visit—and that's where retargeting makes the difference. Instead of losing potential customers, retargeting campaigns help you stay visible and bring them back when they are ready to take action." },
        { key: 'b1b', text: 'Our retargeting advertising services focus on reconnecting your brand with high-potential users across platforms like Google, Meta, and display networks. By using audience segmentation, behavioral tracking, and personalized ad creatives, we ensure your ads are shown to the right people at the right time.' },
        { key: 'b1c', text: 'Whether your goal is to recover abandoned carts, increase inquiries, or boost repeat purchases, our retargeting strategies are built to maximize conversions and improve your overall marketing ROI.' },
      ]),
      bulletStyle: 'value-highlight',
      bullets: [
        '70% — of users are more likely to convert through retargeting',
        '2X–3X — higher conversion rates compared to cold audiences',
        'Lower Cost Per Acquisition — by targeting warm users',
        'Stronger Brand Recall — across multiple platforms',
      ],
      imagePosition: 'right',
      ...(existing?.splitImage ? { image: existing.splitImage } : {}),
    },

    // 3. BENEFITS — icon-grid cards, split header, 6 cards
    {
      _type: 'cardGridSection',
      _key: 'cards01',
      eyebrow: 'Benefits',
      heading: 'How Retargeting Ads Help Your Business Grow',
      subtext: 'Retargeting advertising focuses on warm audiences who already interacted with your brand, increasing the chances of conversion while reducing wasted ad spend.',
      style: 'icon-grid',
      headerLayout: 'split',
      background: 'white',
      cards: [
        { _key: 'ic1', title: 'Reconnect With Interested Users', description: 'Show ads to people who visited your website or engaged with your brand.', svgPath: 'M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4' },
        { _key: 'ic2', title: 'Increase Conversion Rates', description: 'Target users who are already familiar with your offerings.', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5' },
        { _key: 'ic3', title: 'Reduce Lost Opportunities', description: 'Bring back users who left without taking action.', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7 M10 13l2 2 3-3' },
        { _key: 'ic4', title: 'Personalized Ad Experience', description: 'Deliver relevant ads based on user behavior.', svgPath: 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5' },
        { _key: 'ic5', title: 'Multi-Platform Reach', description: 'Engage users across Google Display Network, Facebook, Instagram, and more.', svgPath: 'M3 4h18v12H3z M7 20h10 M12 16v4' },
        { _key: 'ic6', title: 'Improve ROI', description: 'Focus budget on audiences more likely to convert.', svgPath: 'M4 20V14 M9.5 20V9 M15 20V12 M20.5 20V5 M3 20h19' },
      ],
    },

    // 4. WHY BUSINESSES FAIL — compact challenge grid, inline CTA, amber badges
    {
      _type: 'challengeGridSection',
      _key: 'challenge01',
      eyebrow: 'The problem',
      heading: 'Why Many Businesses Fail With Retargeting Ads?',
      subtext: 'Retargeting can deliver strong results—but only when executed strategically. Poor setup often leads to wasted budget and low performance.',
      headerLayout: 'inline-cta',
      cardStyle: 'compact',
      ctaText: 'Book a Strategy Call',
      ctaLink: CONTACT,
      challenges: [
        'Poor Audience Targeting — Showing the same ads to all users instead of segmenting them based on behavior, intent, or stage in the journey.',
        'Ad Fatigue & Low Engagement — Repeatedly showing the same ads leads to reduced interest, lower engagement, and increased costs.',
        'Weak Messaging & Funnel Strategy — Lack of compelling creatives and no structured messaging across different stages of the customer journey.',
        'Tracking & Data Issues — Improper pixel or event setup results in inaccurate data and ineffective targeting.',
      ],
      cardColors: ['amber', 'amber', 'amber', 'amber'],
    },

    // 5. WHY CHOOSE HIGH HORSE — dark section, numbered cards
    {
      _type: 'cardGridSection',
      _key: 'cards02',
      eyebrow: 'Why choose us',
      heading: 'Why Businesses Choose High Horse for Retargeting Ads',
      subtext: 'We build retargeting campaigns that go beyond basic reminders—focused on strategy, personalization, and performance.',
      style: 'dark',
      darkCardStyle: 'numbered',
      headerLayout: 'split',
      cards: [
        { _key: 'dk1', title: 'Advanced Audience Segmentation', description: 'Target users based on actions like page visits, time spent, and cart abandonment.' },
        { _key: 'dk2', title: 'Creative-Driven Campaigns', description: 'Ad creatives designed to re-engage users and drive action.' },
        { _key: 'dk3', title: 'Full Funnel Retargeting Strategy', description: 'Different messaging for awareness, consideration, and conversion stages.' },
        { _key: 'dk4', title: 'Cross-Platform Campaign Execution', description: 'Seamless retargeting across Google, Facebook, Instagram, and display networks.' },
        { _key: 'dk5', title: 'Conversion-Focused Optimization', description: 'Continuous testing to improve click-through rates and conversions.' },
        { _key: 'dk6', title: 'Transparent Reporting', description: 'Clear insights into performance, conversions, and return on ad spend.' },
      ],
    },

    // 6. CTA BAND — blue variant
    {
      _type: 'ctaSection',
      _key: 'cta01',
      heading: 'Turn Lost Visitors into Paying Customers',
      bodyText: block('b4', "Reconnect with users who've already shown interest and bring them back with personalized ads designed to convert and drive more revenue."),
      ctaText: 'Start Retargeting Now',
      ctaLink: CONTACT,
      variant: 'blue',
    },

    // 7. PERFORMANCE METRICS — split layout, white background
    {
      _type: 'statsSection',
      _key: 'stats01',
      eyebrow: 'By the numbers',
      heading: 'Growth Backed by Performance Metrics',
      bodyText: 'Our retargeting campaigns consistently help businesses recover lost traffic, increase conversions, and improve marketing efficiency.',
      layout: 'split',
      background: 'white',
      stats: [
        { _key: 'st1', value: '150+', label: 'Retargeting Campaigns Managed' },
        { _key: 'st2', value: '42% Average', label: 'Increase in Conversion Rate' },
        { _key: 'st3', value: '2.5X Average', label: 'Return on Ad Spend' },
        { _key: 'st4', value: '1.5M+', label: 'Users Re-engaged Successfully' },
        { _key: 'st5', value: '30% Lower', label: 'Cost Per Acquisition' },
        { _key: 'st6', value: '80% Campaigns', label: 'Improved Performance Within 60 Days' },
        { _key: 'st7', value: '90%', label: 'Client Retention Rate' },
      ],
    },

    // 8. RETARGETING AD TYPES — icon-grid cards, split header, 8 cards
    {
      _type: 'cardGridSection',
      _key: 'cards03',
      eyebrow: 'What we do',
      heading: 'Turn Lost Visitors Into Paying Customers with Right Ads Funnel',
      subtext: 'Our retargeting strategies focus on bringing back users who are most likely to convert, using data-driven targeting and personalized ad experiences.',
      style: 'icon-grid',
      headerLayout: 'split',
      cards: [
        { _key: 'at1', title: 'Website Retargeting Ads', description: 'Reconnect with visitors who explored your website, reminding them of your offerings and guiding them back to complete desired actions.', svgPath: 'M3 4h18v16H3z M3 8h18 M7 12h6 M7 16h4' },
        { _key: 'at2', title: 'Dynamic Product Retargeting', description: 'Display personalized ads featuring products users viewed or added to cart, increasing relevance and encouraging them to return and complete purchases.', svgPath: 'M5 7h14l-1.2 12.5H6.2z M9 7V5.5a3 3 0 0 1 6 0V7' },
        { _key: 'at3', title: 'Cart Abandonment Campaigns', description: 'Target users who left items in their cart with tailored ads and reminders, motivating them to return and complete purchases quickly.', svgPath: 'M3 4h2.5l2.2 10.5h10.6L20.5 7H7 M9.5 19a1 1 0 1 0 0 .01 M17 19a1 1 0 1 0 0 .01' },
        { _key: 'at4', title: 'Video Retargeting Ads', description: 'Re-engage users who watched or interacted with your video content by delivering relevant ads that encourage deeper engagement and conversions.', svgPath: 'M3 6h13v12H3z M16 10l5-3v10l-5-3' },
        { _key: 'at5', title: 'Social Media Retargeting', description: 'Reconnect with users who engage with your social profiles or ads, reinforcing brand presence and encouraging them to take the next step.', svgPath: 'M7 11v9H4v-9z M7 11l4-7c1.4 0 2.3 1 2 2.4L12.4 10H18a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7' },
        { _key: 'at6', title: 'Search Retargeting Ads', description: 'Target users based on their previous search behavior, showing relevant ads that match their intent and guide them back to your business.', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8' },
        { _key: 'at7', title: 'Email List Retargeting', description: 'Upload and target your existing email subscribers with personalized ads, ensuring consistent engagement and driving conversions across multiple digital platforms.', svgPath: 'M3 6h18v12H3z M3 7l9 6 9-6' },
        { _key: 'at8', title: 'App Retargeting Campaigns', description: 'Re-engage users who installed your app but became inactive, encouraging them to return, explore features, and complete desired in-app actions.', svgPath: 'M7 2h10v20H7z M11 18h2' },
      ],
    },

    // 9. PROCESS — unified container (cardGrid variant), split header, 4 steps
    {
      _type: 'cardGridSection',
      _key: 'process01',
      eyebrow: 'How we work',
      heading: 'A Strategic Process Built for Retargeting Success',
      subtext: 'Our process ensures your retargeting campaigns are well-planned, properly executed, and continuously optimized.',
      headerLayout: 'split',
      cardContainerStyle: 'unified',
      background: 'white',
      cards: [
        { _key: 'p1', tag: 'STEP 1', title: 'Audience Analysis', description: 'Understand user behavior, engagement patterns, and drop-off points.' },
        { _key: 'p2', tag: 'STEP 2', title: 'Segmentation Strategy', description: 'Divide audiences based on intent, actions, and stage in the funnel.' },
        { _key: 'p3', tag: 'STEP 3', title: 'Campaign Setup & Launch', description: 'Deploy campaigns across platforms with proper tracking and creatives.' },
        { _key: 'p4', tag: 'STEP 4', title: 'Continuous Optimization', description: 'Refine audiences, creatives, and budgets for better performance.' },
      ],
    },

    // 10. CLOSING — text-only split, white bg, blue CTA
    {
      _type: 'textImageSection',
      _key: 'text02',
      eyebrow: 'Capture demand',
      heading: 'Turn Missed Opportunities Into Measurable Growth',
      bodyText: blocks([
        { key: 'cl1', text: 'Retargeting advertising is one of the most powerful ways to convert existing traffic into real business results. Instead of constantly chasing new users, our strategies focus on maximizing the value of your current audience.' },
        { key: 'cl2', text: 'By combining behavioral targeting, personalized creatives, and continuous optimization, we help your brand stay visible, build trust, and drive conversions at the right moment. If your goal is to reduce wasted ad spend and improve conversion rates, our retargeting ad solutions are built to deliver consistent and scalable growth.' },
      ]),
      ctaText: 'Start Your Campaign',
      ctaLink: CONTACT,
      ctaStyle: 'blue',
      background: 'white',
    },
  ]

  // ── 4. Create or update the service page ───────────────────────
  const pageFields = {
    title: 'Retargeting',
    slug: { _type: 'slug', current: SLUG },
    section: 'performance-marketing',
    summary: 'Retargeting ad campaigns that bring back visitors and turn missed opportunities into conversions',
    accentStyle: 'brand',
    expertCtaLabel: 'Start Your Campaign',
    pageBuilder,
    // relatedCaseStudies removed — backup in backups/removed-case-studies-section-retargeting.json
    faqEyebrow: 'Before you ask',
    faqHeading: 'Frequently Asked Questions',
    seo: {
      _type: 'seo',
      metaTitle: 'Retargeting & Remarketing Ad Campaign Services | High Horse',
      metaDescription: 'Reconnect with lost visitors using retargeting ads. Our data-driven remarketing campaigns recover abandoned carts, increase conversions, and boost your ROI across Google, Meta, and display networks.',
    },
  }

  let doc: { _id: string }
  if (existing) {
    await client.patch(existing._id).set(pageFields).commit()
    doc = existing
    console.log(`✓ Patched Retargeting page: ${doc._id}`)
  } else {
    doc = await client.create({ _type: 'servicePage', ...pageFields })
    console.log(`✓ Created Retargeting page: ${doc._id}`)
  }

  // ── 5. Create / reuse FAQ documents ───────────────────────────
  const faqData = [
    {
      question: 'How do retargeting ads work?',
      answer: 'Retargeting ads track users who visit your website and show them ads across platforms to bring them back and convert.',
    },
    {
      question: 'How soon can I see results from retargeting ads?',
      answer: 'Retargeting campaigns can start generating results within days, especially when targeting warm audiences.',
    },
    {
      question: 'Which platforms are best for retargeting ads?',
      answer: 'Popular platforms include Google Display Network, Facebook, Instagram, and YouTube.',
    },
    {
      question: 'Are retargeting ads expensive?',
      answer: 'Retargeting ads are usually more cost-effective since they focus on users already familiar with your brand.',
    },
    {
      question: 'Can retargeting help ecommerce businesses?',
      answer: 'Yes, especially for recovering abandoned carts and increasing repeat purchases.',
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
      category: 'performance-marketing',
      relatedPages: [{ _type: 'reference', _ref: doc._id, _key: doc._id.replace('drafts.', '') }],
      order: i + 1,
    })
    faqIds.push(faq._id)
    console.log(`  ✓ FAQ ${i + 1}: "${faqData[i].question}"`)
  }

  const faqRefs = faqIds.map((id) => ({ _type: 'reference', _ref: id, _key: id.replace('drafts.', '') }))
  await client.patch(doc._id).set({ relatedFaqs: faqRefs }).commit()
  console.log(`✓ Linked ${faqIds.length} FAQs to Retargeting page`)

  // ── 6. Verify ─────────────────────────────────────────────────
  const verify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      title,
      "sections": count(pageBuilder),
      "faqs": count(relatedFaqs),
      "cases": count(relatedCaseStudies),
      relatedCaseStudies[]{ caseStudy->{ clientName } }
    }`,
    { slug: SLUG },
  )
  console.log(`\n✓ ${verify.title}: ${verify.sections} sections, ${verify.faqs} FAQs, ${verify.cases} case studies`)
  if (verify.relatedCaseStudies) {
    for (const entry of verify.relatedCaseStudies) {
      console.log(`  Case study: ${entry.caseStudy?.clientName || 'unknown'}`)
    }
  }

  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
