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
  const doc = await client.fetch(
    `*[_type == "serviceLocationPage" && slug.current == "conversion-rate-optimization-in-greater-noida"][0]{ _id }`
  )
  if (!doc) { console.log('Not found'); return }

  await client.patch(doc._id).set({ 'slug.current': 'conversion-rate-optimization-services-greater-noida' }).commit()
  console.log(`Patched ${doc._id}: slug → conversion-rate-optimization-services-greater-noida`)

  const verify = await client.fetch(
    `*[_type == "serviceLocationPage" && slug.current == "conversion-rate-optimization-services-greater-noida"][0]{ _id, "slug": slug.current }`
  )
  console.log('Verified:', verify?.slug)
}

main().catch(e => { console.error(e); process.exit(1) })
