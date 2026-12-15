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
  if (!hioki || !hioki.challenge) {
    console.log('No challenge field found')
    return
  }
  for (const b of hioki.challenge) {
    if (b._type !== 'block') {
      console.log(`[${b._key}] (type: ${b._type})`)
      continue
    }
    const text = (b.children || []).map((c: any) => c.text || '').join('')
    console.log(`[${b._key}] ${text}`)
  }
}

main()
