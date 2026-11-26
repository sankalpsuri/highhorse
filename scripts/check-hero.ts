import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-08-13',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

async function main() {
  const doc = await client.fetch(
    `*[_type == "servicePage" && slug.current == "retargeting-and-remarketing-ad-campaign-services"][0]{
      _id,
      "hero": pageBuilder[0],
      "sectionTypes": pageBuilder[]._type,
      "sectionCount": count(pageBuilder)
    }`,
  )
  console.log('Document _id:', doc?._id)
  console.log('Section count:', doc?.sectionCount)
  console.log('Section types:', JSON.stringify(doc?.sectionTypes))
  console.log('Hero:', JSON.stringify(doc?.hero, null, 2))
}

main().catch(console.error)
