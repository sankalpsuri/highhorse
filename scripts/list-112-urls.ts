import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
import * as fs from 'fs'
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
  'Branding Agency',
  'Marketing Consulting Agency',
  'Digital Marketing Agency',
]

const LOCATION_ORDER = [
  'Rajouri Garden, Delhi',
  'Delhi',
  'Greater Noida',
  'Ghaziabad',
  'Faridabad',
  'Gurugram',
  'Noida',
]

async function main() {
  const pages = await client.fetch(
    `*[_type == "serviceLocationPage" && service in $services]{ service, location, "slug": slug.current }`,
    { services: SERVICE_ORDER }
  )

  const byService: Record<string, Record<string, string>> = {}
  for (const p of pages) {
    if (!byService[p.service]) byService[p.service] = {}
    byService[p.service][p.location] = p.slug
  }

  const lines: string[] = []
  let total = 0
  const short: string[] = []

  for (const svc of SERVICE_ORDER) {
    const locs = byService[svc] || {}
    lines.push(svc)
    let count = 0
    for (const loc of LOCATION_ORDER) {
      const slug = locs[loc]
      if (slug) {
        lines.push(`https://www.highhorse.in/${slug}`)
        count++
      }
    }
    lines.push('')
    total += count
    if (count < 7) short.push(`${svc}: ${count} pages`)
  }

  fs.writeFileSync('location-page-urls.txt', lines.join('\n'), 'utf-8')
  console.log(`Written to location-page-urls.txt`)
  console.log(`Total: ${total}`)
  if (short.length) {
    for (const s of short) console.log(`INCOMPLETE: ${s}`)
  } else {
    console.log('All 16 services have 7 pages.')
  }
}

main().catch(e => { console.error(e); process.exit(1) })
