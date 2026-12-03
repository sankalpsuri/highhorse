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
  const defaults = await client.fetch(`*[_type == "serviceImageDefaults"] | order(serviceName asc) { serviceName, "hasWhy": defined(whyImage.asset), "hasS1": defined(showcaseImage1.asset), "hasS2": defined(showcaseImage2.asset) }`)
  for (const d of defaults) {
    console.log(`${d.serviceName}: why=${d.hasWhy} s1=${d.hasS1} s2=${d.hasS2}`)
  }
  console.log(`\nTotal: ${defaults.length}`)
}

main().catch(e => { console.error(e); process.exit(1) })
