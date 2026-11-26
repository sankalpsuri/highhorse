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

const FECH_IMAGE_REF = 'image-25cdd79b4ab205d56917c45d92d728b85099db71-2036x783-png'
const BAWA_IMAGE_REF = 'image-d8c19d8bcf8626232bbc142dbebb245e2d7a221f-2036x783-png'

const pages = [
  { slug: 'aeo-geo-services-rajouri-garden-delhi', location: 'Rajouri Garden, Delhi' },
  { slug: 'aeo-geo-services-delhi', location: 'Delhi' },
  { slug: 'aeo-geo-services-greater-noida', location: 'Greater Noida' },
  { slug: 'aeo-geo-services-ghaziabad', location: 'Ghaziabad' },
  { slug: 'aeo-geo-services-faridabad', location: 'Faridabad' },
  { slug: 'aeo-geo-services-gurugram', location: 'Gurugram' },
  { slug: 'aeo-geo-services-noida', location: 'Noida' },
]

async function main() {
  for (const p of pages) {
    const doc = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id }`,
      { slug: p.slug },
    )
    if (!doc) { console.log(`NOT FOUND: ${p.slug}`); continue }

    await client.patch(doc._id).set({
      projectShowcases: [
        {
          _key: 'proj1',
          title: 'US Moving Company',
          image: { _type: 'image', asset: { _type: 'reference', _ref: FECH_IMAGE_REF } },
          alt: `Google Search Console performance – AEO & GEO growth in ${p.location}`,
        },
        {
          _key: 'proj2',
          title: 'Industrial Materials Brand',
          image: { _type: 'image', asset: { _type: 'reference', _ref: BAWA_IMAGE_REF } },
          alt: `Google Search Console organic impressions – AEO & GEO results in ${p.location}`,
        },
      ],
    }).commit()

    console.log(`Patched: ${p.location} (${doc._id})`)
  }
  console.log('\nDone — 7 AEO/GEO pages now have Explore Our Work showcases.')
}

main().catch(e => { console.error(e); process.exit(1) })
