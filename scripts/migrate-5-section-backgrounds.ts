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

  // ── AEO/GEO page ──
  const aeo = await client.fetch(
    `*[_type == "servicePage" && _id == $id][0]{ _id, title, pageBuilder, faqBackground }`,
    { id: AEO_ID },
  )
  if (!aeo) { console.error('AEO/GEO page not found'); process.exit(1) }
  console.log(`AEO/GEO: ${aeo._id} — "${aeo.title}"`)

  let aeoChanged = false
  const aeoPb = (aeo.pageBuilder || []).map((b: any) => {
    // "Our Approach to AI Search Optimization" → white
    if (b._type === 'cardGridSection' && b.heading?.includes('Our Approach to AI Search')) {
      if (b.background !== 'white') {
        console.log(`  ✓ "Our Approach": bg "${b.background || 'default'}" → "white"`)
        aeoChanged = true
        return { ...b, background: 'white' }
      }
      console.log(`  — "Our Approach": already white`)
    }
    // "Why Choose High Horse" → grey (unset white)
    if (b._type === 'challengeGridSection' && b.heading?.includes('Why Choose High Horse')) {
      if (b.background === 'white') {
        console.log(`  ✓ "Why Choose High Horse": bg "white" → unset (grey)`)
        aeoChanged = true
        const { background: _, ...rest } = b
        return rest
      }
      console.log(`  — "Why Choose High Horse": already grey`)
    }
    return b
  })

  // FAQ → grey
  const faqPatch: Record<string, any> = {}
  if (aeo.faqBackground === 'white') {
    console.log(`  ✓ FAQ: bg "white" → "default" (grey)`)
    faqPatch.faqBackground = 'default'
    aeoChanged = true
  } else {
    console.log(`  — FAQ: already grey (${aeo.faqBackground || 'default'})`)
  }

  if (aeoChanged) {
    await client.patch(aeo._id).set({ pageBuilder: aeoPb, ...faqPatch }).commit()
    console.log('  ✓ AEO/GEO document patched')
  }

  // ── Voice SEO page ──
  const voice = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{ _id, title, pageBuilder }`,
    { slug: VOICE_SLUG },
  )
  if (!voice) { console.error('Voice SEO page not found'); process.exit(1) }
  console.log(`\nVoice SEO: ${voice._id} — "${voice.title}"`)

  let voiceChanged = false
  const voicePb = (voice.pageBuilder || []).map((b: any) => {
    // "Why Choose High Horse" → white
    if (b._type === 'challengeGridSection' && b.heading?.includes('Why Choose High Horse')) {
      if (b.background !== 'white') {
        console.log(`  ✓ "Why Choose High Horse": bg "${b.background || 'default'}" → "white"`)
        voiceChanged = true
        return { ...b, background: 'white' }
      }
      console.log(`  — "Why Choose High Horse": already white`)
    }
    // "Key Components of Voice SEO" → grey (unset white)
    if (b._type === 'cardGridSection' && b.heading?.includes('Key Components of Voice SEO')) {
      if (b.background === 'white') {
        console.log(`  ✓ "Key Components": bg "white" → unset (grey)`)
        voiceChanged = true
        const { background: _, ...rest } = b
        return rest
      }
      console.log(`  — "Key Components": already grey`)
    }
    return b
  })

  if (voiceChanged) {
    await client.patch(voice._id).set({ pageBuilder: voicePb }).commit()
    console.log('  ✓ Voice SEO document patched')
  }

  // ── Verify ──
  console.log('\n── Verification ──')
  const aeoV = await client.fetch(
    `*[_type == "servicePage" && _id == $id][0]{
      faqBackground,
      "approach": pageBuilder[_type == "cardGridSection" && heading match "*Our Approach*"][0].background,
      "whyUs": pageBuilder[_type == "challengeGridSection" && heading match "*Why Choose*"][0].background
    }`,
    { id: AEO_ID },
  )
  console.log(`AEO/GEO:`)
  console.log(`  "Our Approach" bg: ${aeoV.approach ?? '(unset)'}`)
  console.log(`  "Why Choose" bg: ${aeoV.whyUs ?? '(unset → grey)'}`)
  console.log(`  FAQ bg: ${aeoV.faqBackground}`)

  const voiceV = await client.fetch(
    `*[_type == "servicePage" && slug.current == $slug][0]{
      "whyUs": pageBuilder[_type == "challengeGridSection" && heading match "*Why Choose*"][0].background,
      "keyComp": pageBuilder[_type == "cardGridSection" && heading match "*Key Components*"][0].background
    }`,
    { slug: VOICE_SLUG },
  )
  console.log(`Voice SEO:`)
  console.log(`  "Why Choose" bg: ${voiceV.whyUs}`)
  console.log(`  "Key Components" bg: ${voiceV.keyComp ?? '(unset → grey)'}`)
  console.log('\nDone.')
}

main().catch((err) => { console.error(err); process.exit(1) })
