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

// SEO service page's second textImage — a Search Console analytics graph.
// Used for GBP since there is no dedicated GBP service page.
const GBP_WHY_IMAGE_REF = 'image-9773dbe31e56374474652a62392f1d770a307770-1394x960-jpg'

async function main() {
  // Get one representative location page per service (the one with images)
  const representatives = await client.fetch(`
    {
      "services": array::unique(*[_type == "serviceLocationPage"].service),
      "pages": *[_type == "serviceLocationPage"] | order(service asc, location asc) {
        service,
        "whyImageRef": whyImage.asset._ref,
        "showcase1Ref": projectShowcases[0].image.asset._ref,
        "showcase2Ref": projectShowcases[1].image.asset._ref
      }
    }
  `)

  const services: string[] = representatives.services
  const pages: { service: string; whyImageRef: string | null; showcase1Ref: string | null; showcase2Ref: string | null }[] = representatives.pages

  console.log(`Found ${services.length} unique services\n`)

  for (const serviceName of services) {
    // Find a page for this service that has images
    const rep = pages.find((p) => p.service === serviceName && p.whyImageRef) ||
                pages.find((p) => p.service === serviceName)

    let whyImageRef = rep?.whyImageRef || null
    const showcase1Ref = rep?.showcase1Ref || null
    const showcase2Ref = rep?.showcase2Ref || null

    // Special case: GBP has no whyImage on any page — use SEO textImage
    if (serviceName === 'Google Business Profile Optimization' && !whyImageRef) {
      whyImageRef = GBP_WHY_IMAGE_REF
    }

    const doc: { _type: 'serviceImageDefaults'; [key: string]: any } = {
      _type: 'serviceImageDefaults',
      serviceName,
    }

    if (whyImageRef) {
      doc.whyImage = { _type: 'image', asset: { _type: 'reference', _ref: whyImageRef } }
    }
    if (showcase1Ref) {
      doc.showcaseImage1 = { _type: 'image', asset: { _type: 'reference', _ref: showcase1Ref } }
    }
    if (showcase2Ref) {
      doc.showcaseImage2 = { _type: 'image', asset: { _type: 'reference', _ref: showcase2Ref } }
    }

    // Check if document already exists
    const existing = await client.fetch(
      `*[_type == "serviceImageDefaults" && serviceName == $serviceName][0]{ _id }`,
      { serviceName }
    )

    if (existing) {
      const { _type: _, ...patchFields } = doc
      await client.patch(existing._id).set(patchFields).commit()
      console.log(`Updated: ${serviceName} (${existing._id})`)
    } else {
      const created = await client.create(doc)
      console.log(`Created: ${serviceName} (${created._id})`)
    }

    const statusParts = [
      `whyImage=${whyImageRef ? 'YES' : 'NO'}`,
      `showcase1=${showcase1Ref ? 'YES' : 'NO'}`,
      `showcase2=${showcase2Ref ? 'YES' : 'NO'}`,
    ]
    console.log(`  ${statusParts.join(', ')}`)
  }

  console.log(`\nDone. ${services.length} serviceImageDefaults documents seeded.`)
}

main().catch((e) => { console.error(e); process.exit(1) })
