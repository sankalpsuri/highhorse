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
  const pages = await client.fetch(`*[_type == "serviceLocationPage"] | order(service asc, location asc) {
    _id, service, location, "slug": slug.current,
    "metaTitle": seo.metaTitle,
    "metaDescription": seo.metaDescription
  }`)
  console.log(JSON.stringify(pages, null, 2))
}

main().catch(e => { console.error(e); process.exit(1) })
