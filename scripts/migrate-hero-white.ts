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

const SLUGS = [
  'search-engine-optimization-seo-growth-services',
  'seo-content-marketing-and-demand-generation-services',
  'voice-search-seo-optimization-services',
  'google-search-ads-management-for-lead-generation',
]

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  for (const slug of SLUGS) {
    const doc = await client.fetch(
      `*[_type == "servicePage" && slug.current == $slug][0]{ _id, title, pageBuilder }`,
      { slug },
    )
    if (!doc) {
      console.error(`✗ Page not found: ${slug}`)
      continue
    }

    const pb: any[] = doc.pageBuilder || []
    const heroIdx = pb.findIndex((b: any) => b._type === 'heroSection')
    if (heroIdx === -1) {
      console.error(`✗ No heroSection in ${doc.title}`)
      continue
    }

    const hero = pb[heroIdx]
    if (hero.heroBackground === 'white') {
      console.log(`– ${doc.title}: already white, skipping`)
      continue
    }

    const updated = [...pb]
    updated[heroIdx] = { ...hero, heroBackground: 'white' }

    await client.patch(doc._id).set({ pageBuilder: updated }).commit()
    console.log(`✓ ${doc.title}: heroBackground → white`)
  }

  console.log('\nVerifying...')
  for (const slug of SLUGS) {
    const doc = await client.fetch(
      `*[_type == "servicePage" && slug.current == $slug][0]{
        title,
        "heroBg": pageBuilder[_type == "heroSection"][0].heroBackground
      }`,
      { slug },
    )
    console.log(`  ${doc?.title}: heroBackground = ${doc?.heroBg}`)
  }

  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
