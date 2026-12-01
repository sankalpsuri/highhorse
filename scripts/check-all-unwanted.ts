import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const c = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-11-25',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const UNWANTED_SERVICES = [
  'Website Maintenance',
  'Digital Marketing Strategy',
  'Marketing Agency',
  'Performance Marketing Agency',
  'Lead Generation Agency',
  'Search Marketing Agency',
  'B2B Marketing Agency',
  'AI Marketing Agency',
]

async function main() {
  const unwanted = await c.fetch(
    `*[_type == "serviceLocationPage" && service in $services] | order(service asc, location asc) { _id, service, location, "slug": slug.current }`,
    { services: UNWANTED_SERVICES }
  )
  console.log(`Total unwanted pages: ${unwanted.length}\n`)
  let current = ''
  for (const p of unwanted) {
    if (p.service !== current) {
      current = p.service
      console.log(`\n${current}:`)
    }
    console.log(`  /${p.slug} [${p._id}]`)
  }
}

main().catch(e => { console.error(e); process.exit(1) })
