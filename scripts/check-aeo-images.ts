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
  const result = await client.fetch(`*[_id == "servicePage-aeo-geo"][0]{
    "allImages": pageBuilder[]{
      _type, _key, heading,
      "imgRef": image.asset._ref,
      "cards": cards[]{ title, "imgRef": image.asset._ref, "chartRef": resultChartImage.asset._ref, "logoRef": clientLogo.asset._ref },
      "projects": projects[]{ title, "imgRef": image.asset._ref }
    }
  }`)
  console.log(JSON.stringify(result, null, 2))
}

main().catch(e => { console.error(e); process.exit(1) })
