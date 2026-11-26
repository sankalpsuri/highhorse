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
  const result = await client.fetch(`{
    "seo": *[_type == "serviceLocationPage" && slug.current == "seo-services-delhi"][0]{
      "showcases": projectShowcases[]{ _key, title, alt, "imgRef": image.asset._ref }
    },
    "voice": *[_type == "serviceLocationPage" && slug.current == "voice-search-seo-delhi"][0]{
      "showcases": projectShowcases[]{ _key, title, alt, "imgRef": image.asset._ref }
    },
    "aeo": *[_type == "serviceLocationPage" && slug.current == "aeo-geo-services-delhi"][0]{
      "showcases": projectShowcases[]{ _key, title, alt, "imgRef": image.asset._ref }
    }
  }`)
  console.log(JSON.stringify(result, null, 2))
}

main().catch(e => { console.error(e); process.exit(1) })
