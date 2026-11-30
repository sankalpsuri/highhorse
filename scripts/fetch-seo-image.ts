import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const c = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-11-25',
  useCdn: false,
})

async function main() {
  const pages = await c.fetch(`*[_type == "servicePage"]{title, "slug": slug.current, "imgs": pageBuilder[_type == "textImageSection"].image.asset->_id}`)
  for (const p of pages) {
    console.log(`${p.slug} => ${JSON.stringify(p.imgs)}`)
  }
}

main().catch(console.error)
