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

async function main() {
  const data = await client.fetch(
    `*[_type == "servicePage" && slug.current == "conversion-focused-ui-ux-design-for-websites"][0]{
      _id,
      title,
      section,
      summary,
      accentStyle,
      expertCtaLabel,
      faqHeading,
      faqEyebrow,
      faqBackground,
      caseStudiesHeading,
      caseStudiesSubtext,
      "sectionTypes": pageBuilder[]._type,
      "sectionKeys": pageBuilder[]._key,
      "sectionHeadings": pageBuilder[].heading,
      "faqCount": count(relatedFaqs),
      "caseStudyCount": count(relatedCaseStudies),
      relatedCaseStudies[]{ _key, _type, metricsFilterTag, overrideMetrics[]{ value, label }, caseStudy->{ _id, clientName } },
      relatedFaqs[]->{ _id, question },
      "heroImage": pageBuilder[_type == "heroSection"][0].heroImage,
      "splitImage": pageBuilder[_type == "textImageSection"][0].image,
      seo
    }`
  )
  if (!data) {
    console.log('Page not found!')
    return
  }
  console.log(JSON.stringify(data, null, 2))
}

main().catch((err) => { console.error(err); process.exit(1) })
