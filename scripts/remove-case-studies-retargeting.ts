import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
import { writeFileSync } from 'fs'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-08-13',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const SLUG = 'retargeting-and-remarketing-ad-campaign-services'

async function main() {
  const data = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id,
      caseStudiesHeading,
      caseStudiesSubtext,
      relatedCaseStudies[]{
        _key,
        _type,
        metricsFilterTag,
        overrideMetrics,
        caseStudy->{ _id, clientName, "slug": slug.current, industry, summary }
      }
    }`,
    { slug: SLUG },
  )

  if (!data) {
    console.error('Page not found')
    process.exit(1)
  }

  console.log('Page ID:', data._id)
  console.log('Has case studies:', !!data.relatedCaseStudies?.length)

  const backup = {
    _removedFrom: SLUG,
    _removedAt: new Date().toISOString(),
    _sectionHeading: data.caseStudiesHeading || 'How Our Strategies Turned Search Demand Into Revenue',
    _sectionSubtext: data.caseStudiesSubtext || 'SEO strategies convert search demand into measurable revenue by attracting high-intent traffic, improving conversions, and delivering consistent business growth.',
    caseStudiesHeading: data.caseStudiesHeading,
    caseStudiesSubtext: data.caseStudiesSubtext,
    relatedCaseStudies: data.relatedCaseStudies,
  }

  writeFileSync(
    'backups/removed-case-studies-section-retargeting.json',
    JSON.stringify(backup, null, 2),
  )
  console.log('Backup saved.')

  await client
    .patch(data._id)
    .unset(['relatedCaseStudies', 'caseStudiesHeading', 'caseStudiesSubtext'])
    .commit()
  console.log('Removed relatedCaseStudies, caseStudiesHeading, caseStudiesSubtext from document.')

  const verify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id,
      "hasCaseStudies": defined(relatedCaseStudies) && count(relatedCaseStudies) > 0,
      "sections": count(pageBuilder)
    }`,
    { slug: SLUG },
  )
  console.log('Verify:', JSON.stringify(verify))
  console.log('Done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
