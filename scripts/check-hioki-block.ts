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
  const hioki = await client.fetch(
    `*[_id == "b323fad4-e2c7-4e81-824b-5fe64a638823"][0]{ challenge }`
  )

  const targetKeys = ['0f92a0bc2a95', '7dc033cdafce', '0a399f8b3313', 'e379555ca385', 'ddf3cf8e5676']

  for (const b of hioki.challenge) {
    if (!targetKeys.includes(b._key)) continue
    console.log(`\n=== Block ${b._key} ===`)
    console.log('Children:', JSON.stringify(b.children, null, 2))
    const fullText = (b.children || []).map((c: any) => c.text || '').join('')
    console.log('Full text:', fullText)
  }
}

main()
