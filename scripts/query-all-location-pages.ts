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

async function main() {
  const docs = await client.fetch(`*[_type == 'serviceLocationPage'] | order(_createdAt asc) { service, location, 'slug': slug.current, _createdAt }`)
  for (const d of docs) {
    console.log(`${d._createdAt} | ${d.service} | ${d.location} | ${d.slug}`)
  }
  console.log(`TOTAL: ${docs.length}`)
}

main().catch((err) => { console.error(err); process.exit(1) })
