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

const VOICE_SLUG = 'voice-search-seo-optimization-services'
const AEO_ID = 'servicePage-aeo-geo'

async function main() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    console.error('Missing SANITY_API_WRITE_TOKEN')
    process.exit(1)
  }

  // ── Voice SEO: remove white background from "What Drives Voice Search Visibility" ──
  const voicePage = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{ _id, title, pageBuilder }`,
    { slug: VOICE_SLUG },
  )

  if (!voicePage) {
    console.error('Voice SEO page not found')
    process.exit(1)
  }

  console.log(`Voice SEO: ${voicePage._id} — "${voicePage.title}"`)

  let voiceChanged = false
  const voicePb = (voicePage.pageBuilder || []).map((b: any) => {
    if (
      b._type === 'cardGridSection' &&
      b.heading?.includes('What Drives Voice Search Visibility')
    ) {
      if (b.background === 'white') {
        console.log(`  voice card-grid: background "white" → unset (default grey)`)
        voiceChanged = true
        const { background: _, ...rest } = b
        return rest
      }
      console.log('  voice card-grid: already not white')
    }
    return b
  })

  if (voiceChanged) {
    await client.patch(voicePage._id).set({ pageBuilder: voicePb }).commit()
    console.log('✓ Voice SEO pageBuilder updated')
  } else {
    console.log('  Voice SEO: nothing to update')
  }

  // ── AEO/GEO: set icon-grid style on "Our AEO & GEO Services" ──
  const aeoPage = await client.fetch(
    `*[_type == "servicePage" && _id == $id][0]{ _id, title, pageBuilder }`,
    { id: AEO_ID },
  )

  if (!aeoPage) {
    console.error('AEO/GEO page not found')
    process.exit(1)
  }

  console.log(`\nAEO/GEO: ${aeoPage._id} — "${aeoPage.title}"`)

  let aeoChanged = false
  const aeoPb = (aeoPage.pageBuilder || []).map((b: any) => {
    if (
      b._type === 'cardGridSection' &&
      b.heading?.includes('Our AEO & GEO Services')
    ) {
      if (b.style !== 'icon-grid' || b.background === 'white') {
        console.log(`  aeo card-grid: style "${b.style || 'default'}" → "icon-grid", removing white background`)
        aeoChanged = true
        const { background: _, ...rest } = b
        return { ...rest, style: 'icon-grid' }
      }
      console.log('  aeo card-grid: already icon-grid with grey bg')
    }
    return b
  })

  if (aeoChanged) {
    await client.patch(aeoPage._id).set({ pageBuilder: aeoPb }).commit()
    console.log('✓ AEO/GEO pageBuilder updated')
  } else {
    console.log('  AEO/GEO: nothing to update')
  }

  // ── Verify ──
  const voiceVerify = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      "cardBg": pageBuilder[_type == "cardGridSection" && heading match "*Voice Search Visibility*"][0].background
    }`,
    { slug: VOICE_SLUG },
  )

  const aeoVerify = await client.fetch(
    `*[_type == "servicePage" && _id == $id][0]{
      "cardStyle": pageBuilder[_type == "cardGridSection" && heading match "*AEO*GEO*"][0].style
    }`,
    { id: AEO_ID },
  )

  console.log('\nVerification:')
  console.log(`  Voice SEO card-grid background: ${voiceVerify.cardBg ?? '(unset — default grey)'}`)
  console.log(`  AEO/GEO card-grid style: ${aeoVerify.cardStyle}`)
  console.log('\nDone.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
