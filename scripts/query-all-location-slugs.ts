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

const SERVICE_ORDER = [
  'Conversion Rate Optimization',
  'Landing Page Development',
  'CRM Automation',
  'Email Marketing',
  'Graphic Design & Creative Ads',
  'Website Maintenance',
  'Digital Marketing Strategy',
  'Marketing Agency',
  'Performance Marketing Agency',
  'Lead Generation Agency',
  'Search Marketing Agency',
  'B2B Marketing Agency',
  'AI Marketing Agency',
  'ChatGPT Ads',
  'Branding Agency',
  'Marketing Consulting Agency',
  'Digital Marketing Agency',
]

const LOCATION_ORDER = [
  'rajouri-garden-delhi',
  'delhi',
  'greater-noida',
  'ghaziabad',
  'faridabad',
  'gurugram',
  'noida',
]

async function main() {
  const pages = await client.fetch(
    `*[_type == "serviceLocationPage" && service in $services] | order(service asc) { service, location, "slug": slug.current }`,
    { services: SERVICE_ORDER }
  )

  const byService: Record<string, { location: string; slug: string }[]> = {}
  for (const p of pages) {
    if (!byService[p.service]) byService[p.service] = []
    byService[p.service].push({ location: p.location, slug: p.slug })
  }

  let total = 0
  const short: string[] = []

  for (const svc of SERVICE_ORDER) {
    const entries = byService[svc] || []
    console.log(svc)
    const sorted = entries.sort((a, b) => {
      const ai = LOCATION_ORDER.findIndex(l => a.slug.endsWith(l))
      const bi = LOCATION_ORDER.findIndex(l => b.slug.endsWith(l))
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
    })
    for (const e of sorted) {
      console.log(`https://www.highhorse.in/${e.slug}`)
    }
    console.log('')
    total += entries.length
    if (entries.length < 7) short.push(`${svc}: ${entries.length} pages`)
  }

  console.log(`Total: ${total}`)
  if (short.length) {
    console.log('Services with fewer than 7 pages:')
    for (const s of short) console.log(`  ${s}`)
  } else {
    console.log('All services have 7 pages.')
  }
}

main().catch(e => { console.error(e); process.exit(1) })
