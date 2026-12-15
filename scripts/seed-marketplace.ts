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

const SLUG = 'marketplace-listing-optimization-for-ecommerce'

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
    console.log(`Marketplace page found (${existing._id}), will patch in place...`)
  }

  // ── 2. Build pageBuilder sections (11 sections) ──────────────
  const pageBuilder = [
    // 1. heroSection — white bg, eyebrow pill, blue highlight
    {
      _type: 'heroSection',
      _key: 'hero01',
      eyebrowText: 'Marketplace Listing Optimization',
      headline: "If Your Listings Aren't Selling, Something's Broken",
      headlineHighlights: ["Something's Broken"],
      subheadline: "If your products aren't converting, the issue is optimization. We improve listings, rankings, visibility, and conversions to turn marketplace traffic into consistent sales.",
      ctaText: 'Optimize Your Listings Now',
      ctaLink: '/contact-search-performance-marketing-agency',
      heroBackground: 'white',
    },
    // 2. textImageSection — Who We Are (image right)
    {
      _type: 'textImageSection',
      _key: 'text01',
      eyebrow: 'Who we are',
      heading: "Boost Your Online Store's Visibility and Sales with High Horse",
      bodyText: blocks([
        { key: 'b1a', text: "Boosting your online store's visibility isn't just about being present — it's about being found, clicked, and chosen. At High Horse, we optimize your marketplace listings to improve search rankings, increase product visibility, and attract the right audience. From keyword optimization to compelling product content, every element is designed to bring more qualified traffic to your store." },
        { key: 'b1b', text: "But visibility alone doesn't drive growth—conversions do. We refine your listings, images, and overall storefront experience to build trust and encourage action. The result is a marketplace presence that not only gets noticed but consistently drives sales and long-term performance." },
      ]),
      imagePosition: 'right',
    },
    // 3. cardGridSection — Why Optimization (4 checkmark icon cards)
    {
      _type: 'cardGridSection',
      _key: 'text02',
      eyebrow: 'Why it matters',
      heading: 'Why Marketplace Optimization Is Key to Online Success',
      subtext: 'Without proper optimization, listings get lost in competition. Effective marketplace optimization improves visibility, builds trust, and consistently drives higher clicks, conversions, and sales.',
      style: 'icon-grid',
      background: 'white',
      cards: [
        { _key: 'wm1', svgPath: CHECK, title: 'Appear in Relevant Searches', description: 'By using the right keywords and descriptions, your products become more discoverable.' },
        { _key: 'wm2', svgPath: CHECK, title: 'Attract More Clicks', description: 'Clear titles and compelling images entice customers to view your listings.' },
        { _key: 'wm3', svgPath: CHECK, title: 'Increase Conversion Rates', description: 'Detailed and accurate product information builds trust, leading to more purchases.' },
        { _key: 'wm4', svgPath: CHECK, title: 'Stay Competitive', description: 'Regular updates and monitoring keep your listings ahead of competitors.' },
      ],
    },
    // 4. challengeGridSection — Problem List (grid, compact, inline CTA)
    {
      _type: 'challengeGridSection',
      _key: 'challenge01',
      eyebrow: 'The problem',
      layout: 'grid',
      cardStyle: 'compact',
      headerLayout: 'inline-cta',
      heading: "You Already Have Listings — Why Aren't They Generating More Sales?",
      subtext: "Just having your products listed isn't enough—if sales aren't growing, your listings aren't working as they should.",
      ctaText: 'Talk to Marketplace Expert',
      ctaLink: '/contact-search-performance-marketing-agency',
      challenges: [
        'Your listings are not ranking for the right search keywords',
        'Titles and descriptions lack optimization and clarity',
        'Product images fail to build trust or grab attention',
        "Pricing isn't competitive within your category",
        'Low reviews or weak ratings reduce buyer confidence',
        "Content doesn't clearly communicate product value",
        'Listings are not optimized to convert visitors into buyers',
      ],
      closingText: "If this sounds familiar, the issue isn't your product, it's how your listings are positioned, optimized, and presented.",
    },
    // 5. cardGridSection — What We Do (icon-grid, split header, 8 cards with SVG icons)
    {
      _type: 'cardGridSection',
      _key: 'cards01',
      eyebrow: 'What we do',
      headerLayout: 'split',
      heading: 'What We Do to Optimize Your Marketplace Performance',
      subtext: "We don't just improve listings—we build a complete marketplace strategy that increases visibility, attracts the right buyers, and drives consistent sales. Every element is optimized with a clear focus on performance and conversions.",
      style: 'icon-grid',
      background: 'white',
      cards: [
        { _key: 'c1', svgPath: 'M4 5h16 M4 10h16 M4 15h10 M4 20h7', title: 'Product Listing Optimization', description: 'We optimize titles, descriptions, and backend keywords to improve search visibility, ensuring your products rank higher and reach the right audience.' },
        { _key: 'c2', svgPath: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M20 20l-4.8-4.8', title: 'Keyword Research & Search Optimization', description: 'We identify high-performing keywords based on search trends and competition, helping your listings appear in relevant searches and attract qualified traffic.' },
        { _key: 'c3', svgPath: 'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15.5 9a1 1 0 1 0 0 .01', title: 'Product Image & Visual Optimization', description: 'We enhance product images to make them more engaging, informative, and conversion-focused, helping build trust and improve click-through rates.' },
        { _key: 'c4', svgPath: 'M3 12V4h8l10 10-8 8z M7.5 8a.5.5 0 1 0 0 .01', title: 'Pricing & Competitor Analysis', description: 'We analyze your competitors and pricing strategy to position your products effectively, ensuring you stay competitive without compromising margins.' },
        { _key: 'c5', svgPath: 'M4 18l5-5 4 4 7-8 M15 9h5v5', title: 'Conversion Rate Optimization (CRO)', description: 'We improve product content, layout, and messaging to reduce drop-offs and increase the chances of turning visitors into paying customers.' },
        { _key: 'c6', svgPath: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z', title: 'Review & Rating Strategy', description: 'We guide strategies to improve product reviews and ratings, helping build credibility and influence purchase decisions.' },
        { _key: 'c7', svgPath: 'M3 9l1.5-5h15L21 9 M4 9v11h16V9 M3 9h18 M9 20v-6h6v6', title: 'Storefront & Brand Optimization', description: 'We optimize your brand storefront with structured layouts and content, creating a consistent and professional shopping experience for customers.' },
        { _key: 'c8', svgPath: 'M4 20V14 M9.5 20V9 M15 20V12 M20.5 20V5 M3 20h19', title: 'Performance Tracking & Continuous Improvement', description: 'We monitor listing performance, analyze data, and continuously optimize strategies to ensure long-term growth and consistent marketplace sales.' },
      ],
    },
    // 6. techSliderSection — Platforms (split header, 11 logos)
    {
      _type: 'techSliderSection',
      _key: 'slider01',
      eyebrow: 'Platforms',
      headerLayout: 'split',
      heading: 'Platforms Where Our Marketplace Optimization Services Work',
      subtext: 'We optimize listings across leading marketplaces, helping your products rank better, reach targeted audiences, and consistently generate higher conversions and sales.',
      logos: [
        { _key: 'l1', name: 'Amazon', displayText: 'A', bgColor: '#232F3E', textColor: '#FF9900' },
        { _key: 'l2', name: 'eBay', displayText: 'eBay', bgColor: '#E53238', textColor: '#FFFFFF' },
        { _key: 'l3', name: 'Etsy', displayText: 'Etsy', bgColor: '#F1641E', textColor: '#FFFFFF' },
        { _key: 'l4', name: 'Flipkart', displayText: 'F', bgColor: '#2874F0', textColor: '#FFFFFF' },
        { _key: 'l5', name: 'Meesho', displayText: 'M', bgColor: '#570A57', textColor: '#FFFFFF' },
        { _key: 'l6', name: 'AJIO', displayText: 'AJIO', bgColor: '#2D2D2D', textColor: '#FFFFFF' },
        { _key: 'l7', name: 'Nykaa', displayText: 'N', bgColor: '#FC2779', textColor: '#FFFFFF' },
        { _key: 'l8', name: 'Myntra', displayText: 'M', bgColor: '#FF3F6C', textColor: '#FFFFFF' },
        { _key: 'l9', name: 'IndiaMART', displayText: 'IM', bgColor: '#1B6AAA', textColor: '#FFFFFF' },
        { _key: 'l10', name: 'Blinkit', displayText: 'B', bgColor: '#F8CB46', textColor: '#1B1B1B' },
        { _key: 'l11', name: 'Zepto', displayText: 'Z', bgColor: '#7B2D8E', textColor: '#FFFFFF' },
      ],
    },
    // 7. ctaSection — CTA Band (blue variant)
    {
      _type: 'ctaSection',
      _key: 'cta01',
      heading: "Let's Turn Your Listings Into Consistent Revenue Drivers",
      bodyText: block('b3', "Share your product details, and we'll help you optimize listings, improve visibility, increase conversions, and scale your marketplace sales effectively."),
      ctaText: 'Optimize Your Listings',
      ctaLink: '/contact-search-performance-marketing-agency',
      variant: 'blue',
    },
    // 8. statsSection — Numbers (split, white bg)
    {
      _type: 'statsSection',
      _key: 'stats01',
      eyebrow: 'Results',
      heading: 'Optimized for Sales, Backed by Data and Marketplace Insights',
      bodyText: 'When listings are optimized the right way, performance starts improving across every level. Visibility increases, clicks grow, and conversions follow. These results come from keyword-driven optimization, better product presentation, and strategies focused on ranking, trust, and consistent sales growth.',
      layout: 'split',
      background: 'white',
      stats: [
        { _key: 'st1', value: '1000+', label: 'product listings optimized' },
        { _key: 'st2', value: '4X', label: 'increase in product visibility and impressions' },
        { _key: 'st3', value: '2.5X', label: 'improvement in conversion rates' },
        { _key: 'st4', value: '70%', label: 'increase in click-through rates (CTR)' },
        { _key: 'st5', value: '50+', label: 'brands scaled through marketplace optimization' },
        { _key: 'st6', value: '5+', label: 'years of marketplace experience' },
        { _key: 'st7', value: '60%', label: 'boost in organic ranking positions' },
        { _key: 'st8', value: '3X', label: 'growth in monthly marketplace revenue' },
      ],
    },
    // 9. processStepsSection — Process (unified container, split header)
    {
      _type: 'processStepsSection',
      _key: 'process01',
      eyebrow: 'How we work',
      headerLayout: 'split',
      containerStyle: 'unified',
      heading: 'How We Optimize Your Marketplace Listings for Better Performance',
      subtext: 'Our process is focused on improving visibility, increasing conversions, and turning your listings into consistent revenue drivers.',
      steps: [
        { _key: 'p1', stepTitle: 'Understand Your Product & Market', stepDescription: 'We analyze your product, target audience, and competition to identify gaps, opportunities, and positioning for better marketplace performance.' },
        { _key: 'p2', stepTitle: 'Keyword & Search Strategy Planning', stepDescription: 'We research high-intent keywords and search trends to ensure your listings rank for relevant queries and attract the right buyers.' },
        { _key: 'p3', stepTitle: 'Listing Content Optimization', stepDescription: 'We optimize titles, descriptions, bullet points, and backend keywords to improve visibility, clarity, and conversion potential.' },
        { _key: 'p4', stepTitle: 'Visual & Conversion Enhancement', stepDescription: 'We refine product images, creatives, and content structure to build trust, improve engagement, and increase click-through and conversion rates.' },
        { _key: 'p5', stepTitle: 'Monitor, Test & Scale', stepDescription: 'We continuously track performance, test improvements, and optimize listings to maintain rankings, improve conversions, and scale marketplace sales.' },
      ],
    },
    // 10. cardGridSection — Why Choose Us (dark, numbered)
    {
      _type: 'cardGridSection',
      _key: 'partner01',
      eyebrow: 'Why choose us',
      headerLayout: 'split',
      style: 'dark',
      darkCardStyle: 'numbered',
      heading: 'What Makes High Horse the Right Marketplace Optimization Partner',
      subtext: 'Choosing the right marketplace optimization partner directly impacts your visibility, conversions, and overall sales growth. Businesses trust us because we combine data-driven strategies, platform expertise, and performance-focused execution to deliver consistent, scalable marketplace results.',
      cards: [
        { _key: 'pr1', title: 'Optimization-first approach aligned with your sales and revenue goals' },
        { _key: 'pr2', title: 'Listings optimized for visibility, ranking, and long-term marketplace growth' },
        { _key: 'pr3', title: 'Data-driven keyword and content strategies for better performance' },
        { _key: 'pr4', title: 'On-time execution with strong attention to listing quality and accuracy' },
        { _key: 'pr5', title: 'Transparent communication with regular performance insights and updates' },
        { _key: 'pr6', title: 'Strategies designed to increase clicks, conversions, and consistent marketplace sales' },
      ],
    },
    // 11. cardGridSection — Categories (icon-grid, split header, 8 cards with SVG icons)
    {
      _type: 'cardGridSection',
      _key: 'cards03',
      eyebrow: 'Categories',
      headerLayout: 'split',
      heading: 'eCommerce Categories We Scale with Marketplace Optimization',
      subtext: 'We optimize product listings across eCommerce categories, ensuring every product ranks better, attracts the right buyers, and converts consistently.',
      style: 'icon-grid',
      background: 'white',
      cards: [
        { _key: 'cat1', svgPath: 'M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z', title: 'Fashion & Apparel', description: 'We optimize listings with strong visuals, clear descriptions, and keyword-rich titles to improve discoverability and increase conversions in competitive fashion categories.' },
        { _key: 'cat2', svgPath: 'M9 3h6v4H9z M8 7h8v14H8z M8 12h8', title: 'Beauty & Personal Care', description: 'We enhance product content, images, and positioning to build trust, highlight benefits, and drive higher engagement and repeat purchases.' },
        { _key: 'cat3', svgPath: 'M7 2h10v20H7z M11 18h2', title: 'Electronics & Gadgets', description: 'We optimize technical product listings with clear specifications, structured content, and comparison-driven messaging to improve conversions and reduce buyer confusion.' },
        { _key: 'cat4', svgPath: 'M3 11l9-7 9 7 M5 9.5V20h14V9.5 M10 20v-5h4v5', title: 'Home & Kitchen', description: 'We improve product presentation with lifestyle images, detailed descriptions, and keyword optimization to increase visibility and drive consistent sales.' },
        { _key: 'cat5', svgPath: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 9v5 M9.5 11.5h5', title: 'Health & Wellness', description: 'We create trust-focused listings with clear benefits, accurate information, and optimized content to improve credibility and conversions.' },
        { _key: 'cat6', svgPath: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M9 10h.01 M15 10h.01 M9 14.5c1.6 1.4 4.4 1.4 6 0', title: 'Baby & Kids Products', description: 'We optimize listings with clear, safety-focused messaging and engaging visuals to build trust and improve purchase decisions for parents.' },
        { _key: 'cat7', svgPath: 'M6 8v8 M18 8v8 M3 10v4 M21 10v4 M6 12h12', title: 'Sports & Fitness', description: 'We enhance product listings with benefit-driven content and visuals to attract active buyers and improve conversion rates.' },
        { _key: 'cat8', svgPath: 'M6 3h12l3 6-9 12L3 9z M3 9h18 M9 3l3 18 3-18', title: 'Jewelry & Accessories', description: 'We focus on premium visuals, compelling descriptions, and keyword optimization to improve product appeal and increase high-intent conversions.' },
      ],
    },
  ]

  // ── 3. Upsert the service page ─────────────────────────────────
  const fields = {
    title: 'Marketplace Optimisation',
    slug: { _type: 'slug', current: SLUG },
    section: 'experience-systems',
    summary: 'Marketplace listing optimization that improves visibility, rankings, and conversions to turn marketplace traffic into consistent sales',
    accentStyle: 'brand',
    faqBackground: 'default',
    pageBuilder,
  }

  let docId: string
  if (existing) {
    await client.patch(existing._id).set(fields).commit()
    docId = existing._id
    console.log(`✓ Patched Marketplace Optimisation page: ${docId}`)
  } else {
    const doc = await client.create({ _type: 'servicePage', ...fields })
    docId = doc._id
    console.log(`✓ Created Marketplace Optimisation page: ${docId}`)
  }

  // ── 4. Upsert 4 FAQ documents ──────────────────────────────────
  const faqData = [
    {
      question: 'Why are my marketplace listings not generating sales?',
      answer: 'Usually it\'s not the product, it\'s poor visibility, weak content, or listings not optimized for search and conversions.',
    },
    {
      question: 'How long does it take to see results from listing optimization?',
      answer: 'Some improvements are visible within weeks, but consistent growth comes from ongoing optimization and performance tracking.',
    },
    {
      question: 'What are backend keywords in marketplace listings?',
      answer: 'They are hidden keywords that help improve search visibility without appearing in the visible product content.',
    },
    {
      question: 'How do I know if my listings need optimization?',
      answer: 'If your products have low visibility, poor conversions, or inconsistent sales, optimization is usually required.',
    },
  ]

  const existingFaqs = await client.fetch<{ _id: string; question: string }[]>(
    `*[_type == "faq" && references($pageId)]{ _id, question }`,
    { pageId: docId },
  )

  const faqIds: string[] = []
  for (let i = 0; i < faqData.length; i++) {
    const match = existingFaqs.find((f) => f.question === faqData[i].question)
    if (match) {
      await client.patch(match._id).set({
        answer: [{
          _type: 'block', _key: `ans${i}`, style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: `sp${i}`, marks: [], text: faqData[i].answer }],
        }],
      }).commit()
      faqIds.push(match._id)
      console.log(`  ✓ FAQ ${i + 1} patched: "${faqData[i].question}"`)
    } else {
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
      console.log(`  ✓ FAQ ${i + 1} created: "${faqData[i].question}"`)
    }
  }

  const faqRefs = faqIds.map((id) => ({ _type: 'reference', _ref: id, _key: id.replace('drafts.', '') }))
  await client.patch(docId).set({ relatedFaqs: faqRefs }).commit()
  console.log(`✓ Linked ${faqIds.length} FAQs to Marketplace page`)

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
  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
