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

const PREFIXES = [
  'conversion-rate-optimization-services-',
  'landing-page-development-services-',
  'crm-automation-services-',
  'email-marketing-services-',
  'graphic-design-creative-ads-',
]
const LOCATIONS = ['rajouri-garden-delhi','delhi','greater-noida','ghaziabad','faridabad','gurugram','noida']

async function main() {
  const slugs = PREFIXES.flatMap(p => LOCATIONS.map(l => p + l))

  const sanityPages = await client.fetch(
    `*[_type == "serviceLocationPage" && slug.current in $slugs]{ "slug": slug.current }`,
    { slugs }
  )
  const sanitySet = new Set(sanityPages.map((p: any) => p.slug))

  const oldCro = await client.fetch(
    `*[_type == "serviceLocationPage" && slug.current == "conversion-rate-optimization-in-greater-noida"][0]{ _id, "slug": slug.current }`
  )

  const problems: string[] = []

  for (const slug of slugs) {
    const inSanity = sanitySet.has(slug)
    let httpStatus = 0
    try {
      const res = await fetch(`http://localhost:3000/${slug}`, { method: 'HEAD', redirect: 'manual' })
      httpStatus = res.status
    } catch { httpStatus = -1 }

    if (!inSanity || httpStatus !== 200) {
      problems.push(`/${slug}  sanity=${inSanity}  http=${httpStatus}`)
    }
  }

  if (problems.length === 0 && !oldCro) {
    console.log('all 35 OK')
  } else {
    for (const p of problems) console.log(p)
    if (oldCro) {
      console.log(`\nOLD SLUG EXISTS: /${oldCro.slug} (_id: ${oldCro._id})`)
    }
  }
}

main().catch(e => { console.error(e); process.exit(1) })
