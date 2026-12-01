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

const SLUGS = [
  'email-marketing-services-rajouri-garden-delhi',
  'email-marketing-services-delhi',
  'email-marketing-services-greater-noida',
  'email-marketing-services-ghaziabad',
  'email-marketing-services-faridabad',
  'email-marketing-services-gurugram',
  'email-marketing-services-noida',
  'graphic-design-creative-ads-rajouri-garden-delhi',
  'graphic-design-creative-ads-delhi',
  'graphic-design-creative-ads-greater-noida',
  'graphic-design-creative-ads-ghaziabad',
  'graphic-design-creative-ads-faridabad',
  'graphic-design-creative-ads-gurugram',
  'graphic-design-creative-ads-noida',
]

async function main() {
  console.log('=== SANITY DATA VERIFICATION ===\n')

  const pages = await client.fetch(`*[_type == "serviceLocationPage" && slug.current in $slugs] | order(service asc, slug.current asc) {
    service, location, "slug": slug.current,
    "hasWhyImage": defined(whyImage.asset),
    "whyImageRef": whyImage.asset._ref,
    "showcaseCount": count(projectShowcases),
    "showcase1HasImage": defined(projectShowcases[0].image.asset),
    "showcase1Ref": projectShowcases[0].image.asset._ref,
    "showcase2HasImage": defined(projectShowcases[1].image.asset),
    "showcase2Ref": projectShowcases[1].image.asset._ref,
    "showcase1Alt": projectShowcases[0].alt,
    "showcase2Alt": projectShowcases[1].alt,
    "hasMetaTitle": defined(seo.metaTitle),
    "hasFaqs": count(faqs) > 0,
    "faqCount": count(faqs),
    "hasProcessSteps": count(processSteps) > 0,
    "stepCount": count(processSteps),
    "hasServiceCards": count(serviceCards) > 0,
    "cardCount": count(serviceCards),
    "hasDifferentiators": count(differentiators) > 0,
    "diffCount": count(differentiators),
    "hasIndustries": count(industries) > 0,
    "industryCount": count(industries),
    heroHeadline,
    "hasDefaultWhyImage": count(*[_type == "serviceImageDefaults" && serviceName == ^.service && defined(whyImage.asset)]) > 0,
    "hasDefaultShowcase1": count(*[_type == "serviceImageDefaults" && serviceName == ^.service && defined(showcaseImage1.asset)]) > 0,
    "hasDefaultShowcase2": count(*[_type == "serviceImageDefaults" && serviceName == ^.service && defined(showcaseImage2.asset)]) > 0
  }`, { slugs: SLUGS })

  if (pages.length !== 14) {
    console.log(`ERROR: Expected 14 pages, found ${pages.length}`)
    const foundSlugs = pages.map((p: any) => p.slug)
    for (const s of SLUGS) {
      if (!foundSlugs.includes(s)) console.log(`  MISSING: ${s}`)
    }
  } else {
    console.log(`Found all 14 pages in Sanity.\n`)
  }

  let problems = 0
  for (const p of pages) {
    const issues: string[] = []

    if (!p.hasWhyImage && !p.hasDefaultWhyImage) issues.push('NO whyImage (no page-level, no default)')
    if (p.showcaseCount < 2) issues.push(`Only ${p.showcaseCount} showcases (need 2)`)
    if (p.showcaseCount >= 1 && !p.showcase1HasImage && !p.hasDefaultShowcase1) issues.push('Showcase #1 missing image')
    if (p.showcaseCount >= 2 && !p.showcase2HasImage && !p.hasDefaultShowcase2) issues.push('Showcase #2 missing image')
    if (!p.hasMetaTitle) issues.push('Missing SEO meta title')
    if (p.faqCount < 7) issues.push(`Only ${p.faqCount} FAQs (need 7)`)
    if (p.stepCount < 5) issues.push(`Only ${p.stepCount} process steps (need 5)`)
    if (p.cardCount < 7) issues.push(`Only ${p.cardCount} service cards (need 7)`)
    if (p.diffCount < 6) issues.push(`Only ${p.diffCount} differentiators (need 6)`)
    if (p.industryCount < 6) issues.push(`Only ${p.industryCount} industries (need 6)`)

    const status = issues.length === 0 ? 'OK' : 'PROBLEMS'
    console.log(`${p.service} in ${p.location} (/${p.slug}): ${status}`)
    console.log(`  whyImage=${p.hasWhyImage ? p.whyImageRef : (p.hasDefaultWhyImage ? 'FROM DEFAULT' : 'MISSING')}`)
    console.log(`  showcases=${p.showcaseCount}, img1=${p.showcase1HasImage}, img2=${p.showcase2HasImage}`)
    console.log(`  FAQs=${p.faqCount}, steps=${p.stepCount}, cards=${p.cardCount}, diffs=${p.diffCount}, industries=${p.industryCount}`)
    if (issues.length > 0) {
      for (const issue of issues) console.log(`  *** ${issue}`)
      problems += issues.length
    }
  }

  console.log(`\n=== SUMMARY ===`)
  console.log(`Total pages: ${pages.length}`)
  console.log(`Total problems: ${problems}`)

  // Check HTTP rendering
  console.log(`\n=== HTTP RENDERING CHECK ===\n`)
  for (const slug of SLUGS) {
    try {
      const res = await fetch(`http://localhost:3000/${slug}`)
      const html = await res.text()
      const hasPlaceholder = html.includes('Image coming soon')
      const hasSanityCdn = html.includes('cdn.sanity.io')
      const hasProtected1 = html.includes('Search and digital growth work across industries.')
      const hasProtected2 = html.includes('Make Claims')
      const hasFaqJsonLd = html.includes('FAQPage')
      const hasBreadcrumbJsonLd = html.includes('BreadcrumbList')
      const hasExploreOurWork = html.includes('Explore Our Work')

      const httpIssues: string[] = []
      if (res.status !== 200) httpIssues.push(`HTTP ${res.status}`)
      if (hasPlaceholder) httpIssues.push('Has "Image coming soon"')
      if (!hasSanityCdn) httpIssues.push('No Sanity CDN images')
      if (!hasProtected1) httpIssues.push('Missing "Search and digital growth work across industries."')
      if (!hasProtected2) httpIssues.push('Missing "We Don\'t Make Claims"')
      if (!hasFaqJsonLd) httpIssues.push('Missing FAQ JSON-LD')
      if (!hasBreadcrumbJsonLd) httpIssues.push('Missing Breadcrumb JSON-LD')
      if (!hasExploreOurWork) httpIssues.push('Missing "Explore Our Work" section')

      const status = httpIssues.length === 0 ? 'OK' : 'PROBLEMS'
      console.log(`/${slug}: ${status} (${res.status})`)
      for (const issue of httpIssues) console.log(`  *** ${issue}`)
    } catch (e: any) {
      console.log(`/${slug}: FETCH ERROR - ${e.message}`)
    }
  }
}

main().catch(e => { console.error(e); process.exit(1) })
