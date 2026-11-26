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

const VOICE_WHY_IMAGE_REF = 'image-b87eeacd44f9157fed1d687b768817184a302be5-2115x1491-jpg'

const slugs = [
  'voice-search-seo-rajouri-garden-delhi',
  'voice-search-seo-delhi',
  'voice-search-seo-greater-noida',
  'voice-search-seo-ghaziabad',
  'voice-search-seo-faridabad',
  'voice-search-seo-gurugram',
  'voice-search-seo-noida',
]

async function main() {
  for (const slug of slugs) {
    const doc = await client.fetch(
      `*[_type == "serviceLocationPage" && slug.current == $slug][0]{ _id, location, "currentWhyRef": whyImage.asset._ref, "showcaseRefs": projectShowcases[].image.asset._ref }`,
      { slug },
    )
    if (!doc) {
      console.log('NOT FOUND: ' + slug)
      continue
    }

    console.log(`${doc.location}:`)
    console.log(`  whyImage before: ${doc.currentWhyRef}`)
    console.log(`  showcases before: ${JSON.stringify(doc.showcaseRefs)}`)

    await client.patch(doc._id).set({
      whyImage: {
        _type: 'image',
        asset: { _type: 'reference', _ref: VOICE_WHY_IMAGE_REF },
      },
    }).commit()

    console.log(`  whyImage after:  ${VOICE_WHY_IMAGE_REF}`)
    console.log('')
  }

  console.log('Done — all 7 Voice SEO pages updated.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
