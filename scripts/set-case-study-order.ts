import { createClient } from 'next-sanity'
import { config } from 'dotenv'
config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2026-08-13',
  token: process.env.SANITY_API_WRITE_TOKEN!,
  useCdn: false,
})

const ORDER: { match: string; displayOrder: number }[] = [
  { match: 'HIOKI India', displayOrder: 1 },
  { match: 'Terra Curtains', displayOrder: 2 },
  { match: 'Skylive', displayOrder: 3 },
  { match: 'FECH', displayOrder: 4 },
  { match: 'Setmi', displayOrder: 5 },
]

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  const all: { _id: string; clientName: string; displayOrder?: number }[] = await client.fetch(
    `*[_type == "caseStudy" && !(_id in path("drafts.**"))]{ _id, clientName, displayOrder }`
  )
  console.log(`Found ${all.length} published case studies\n`)

  for (const { match, displayOrder } of ORDER) {
    const doc = all.find((d) => d.clientName.toLowerCase().includes(match.toLowerCase()))
    if (!doc) {
      console.log(`  ✗ "${match}" not found — skipping`)
      continue
    }
    await client.patch(doc._id).set({ displayOrder }).commit()
    console.log(`  ✓ ${doc.clientName} → displayOrder: ${displayOrder}`)
  }

  console.log('\nFinal order:')
  const ordered: { clientName: string; displayOrder?: number }[] = await client.fetch(
    `*[_type == "caseStudy" && !(_id in path("drafts.**"))] | order(coalesce(displayOrder, 9999) asc, publishedAt desc){ clientName, displayOrder }`
  )
  ordered.forEach((cs, i) => {
    console.log(`  ${i + 1}. ${cs.clientName} (order: ${cs.displayOrder ?? 'none'})`)
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
