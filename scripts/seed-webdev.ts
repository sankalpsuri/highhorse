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

const SLUG = 'high-conversion-website-development-services'
const UIUX_SLUG = 'conversion-focused-ui-ux-design-for-websites'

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
  // ── 1. Fetch existing page ───────────────────────────────────
  const existing = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id,
      pageBuilder
    }`,
    { slug: SLUG },
  )

  if (!existing) {
    console.error('Web Dev page not found — create it first.')
    process.exit(1)
  }
  console.log(`Found Web Dev page: ${existing._id}`)

  // ── 2. Check if portfolio showcase already exists ────────────
  const hasShowcase = existing.pageBuilder?.some(
    (b: any) => b._type === 'portfolioShowcaseSection',
  )
  if (hasShowcase) {
    console.log('Portfolio showcase section already present — updating it.')
  }

  // ── 3. Fetch portfolio images from UI/UX page ───────────────
  const uiux = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      "items": pageBuilder[_type == "portfolioShowcaseSection"][0].items[]{ _key, tag, title, description, image }
    }`,
    { slug: UIUX_SLUG },
  )

  const powdertekImage = uiux?.items?.find((i: any) => i.title === 'Powdertek')?.image
  const skyliveImage = uiux?.items?.find((i: any) => i.title?.trim().startsWith('Skylive'))?.image

  if (!powdertekImage) console.warn('⚠ Powdertek image not found on UI/UX page')
  if (!skyliveImage) console.warn('⚠ Skylive image not found on UI/UX page')

  // ── 4. Build the portfolio showcase section ─────────────────
  const showcaseSection = {
    _type: 'portfolioShowcaseSection' as const,
    _key: 'showcase01',
    eyebrow: 'Our work',
    heading: 'Where Ideas Turned Into High-Performing Experiences',
    subtext: "We've developed websites for brands across industries, transforming their digital presence through strategic design and development.",
    headerLayout: 'split',
    items: [
      {
        _key: 'ws1',
        tag: 'Architectural Coatings',
        title: 'Powdertek',
        description: '3D facade visualisation & mockups, interactive shade exploration (wood effects & solid shades), smooth motion design & micro-animations.',
        ...(powdertekImage ? { image: powdertekImage } : {}),
        link: '/powdertek-building-an-interactive-digital-experience-for-architectural-finishes',
      },
      {
        _key: 'ws2',
        tag: 'Electronics',
        title: 'Skylive India',
        description: 'Shopify e-commerce development, smart TV product catalog & collection setup, conversion-focused storefront design, analytics & tracking integration.',
        ...(skyliveImage ? { image: skyliveImage } : {}),
        link: '/skylive-case-study-building-a-3d-powered-website-and-digital-product-experience',
      },
    ],
  }

  // ── 5. Insert into pageBuilder (after process, before checklist) ──
  const pb = [...(existing.pageBuilder || [])]

  if (hasShowcase) {
    const idx = pb.findIndex((b: any) => b._type === 'portfolioShowcaseSection')
    pb[idx] = showcaseSection
  } else {
    const processIdx = pb.findIndex((b: any) => b._key === 'process01' || b._type === 'processStepsSection')
    if (processIdx >= 0) {
      pb.splice(processIdx + 1, 0, showcaseSection)
    } else {
      const checklistIdx = pb.findIndex((b: any) => b._key === 'checklist01' || b._type === 'checklistSection')
      if (checklistIdx >= 0) {
        pb.splice(checklistIdx, 0, showcaseSection)
      } else {
        pb.push(showcaseSection)
      }
    }
  }

  // ── 6. Patch page (preserves all other fields) ──────────────
  await client
    .patch(existing._id)
    .set({ pageBuilder: pb })
    .commit()
  console.log(`✓ ${hasShowcase ? 'Updated' : 'Added'} portfolio showcase section`)

  // ── 7. Verify ───────────────────────────────────────────────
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
  console.log(`  Section types: ${verify.sectionTypes?.join(', ')}`)

  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
