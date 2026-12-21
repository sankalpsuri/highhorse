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

const SLUG = 'google-search-ads-management-for-lead-generation'

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  const page = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      _id, title, pageBuilder
    }`,
    { slug: SLUG },
  )

  if (!page) {
    console.error('Search Ads page not found')
    process.exit(1)
  }

  console.log(`Found page: ${page._id} — "${page.title}"`)

  const pb: any[] = page.pageBuilder || []
  let changed = false

  const updated = pb.map((b: any) => {
    if (b._type === 'statsSection' && b.heading?.includes('See Our Journey Through Numbers')) {
      if (b.background !== 'white') {
        console.log(`  stats: background "${b.background || 'default'}" → "white"`)
        changed = true
        return { ...b, background: 'white' }
      }
      console.log('  stats: already white')
    }

    if (b._type === 'cardGridSection' && b.heading?.includes('Turn High-Intent Searches')) {
      if (b.style !== 'icon-grid') {
        console.log(`  card-grid: style "${b.style || 'default'}" → "icon-grid"`)
        changed = true
        return { ...b, style: 'icon-grid' }
      }
      console.log('  card-grid: already icon-grid')
    }

    return b
  })

  if (!changed) {
    console.log('Nothing to update.')
    return
  }

  await client.patch(page._id).set({ pageBuilder: updated }).commit()
  console.log('✓ pageBuilder updated')

  const verify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      "statsBg": pageBuilder[_type == "statsSection"][0].background,
      "cardStyle": pageBuilder[_type == "cardGridSection" && heading match "*Turn High-Intent*"][0].style
    }`,
    { slug: SLUG },
  )
  console.log(`\nVerification:`)
  console.log(`  stats background: ${verify.statsBg}`)
  console.log(`  card-grid style: ${verify.cardStyle}`)
  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
