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

async function main() {
  const unwanted = await c.fetch(`*[_type == "serviceLocationPage" && service in ["Website Maintenance","Digital Marketing Strategy","Marketing Agency","Performance Marketing Agency"]]{ _id, service, location, "slug": slug.current }`)
  console.log('Unwanted pages found:', unwanted.length)
  for (const p of unwanted) {
    console.log(`  ${p.service} - ${p.location} (/${p.slug}) [${p._id}]`)
  }
}

main().catch(e => { console.error(e); process.exit(1) })
