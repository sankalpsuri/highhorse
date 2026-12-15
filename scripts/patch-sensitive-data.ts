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

function replaceBlockText(blocks: any[], key: string, oldText: string, newText: string): any[] {
  return blocks.map((b: any) => {
    if (b._key !== key) return b
    return {
      ...b,
      children: (b.children || []).map((c: any) => ({
        ...c,
        text: (c.text || '').replace(oldText, newText),
      })),
    }
  })
}

async function main() {
  // ═══════════════════════════════════════════════════════════════
  // HIOKI — remove ₹20.9 lakh ad spend
  // ═══════════════════════════════════════════════════════════════
  const hioki = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "hioki-india-scaling-qualified-b2b-leads-through-high-intent-google-ads"][0]{ _id, challenge }`
  )

  let hiokiChallenge = hioki.challenge

  // Block 0f92a0bc2a95
  console.log('HIOKI [0f92a0bc2a95]:')
  console.log('  BEFORE: Over the course of the engagement, High Horse has managed approximately ₹20.9 lakh in Google Ads spend and generated 4,000+ conversions, while continuously working to improve lead quality, campaign efficiency, budget allocation, and return on advertising investment.')
  console.log('  AFTER:  Over the course of the engagement, High Horse has managed the Google Ads programme and generated 4,000+ conversions, while continuously working to improve lead quality, campaign efficiency, budget allocation, and return on advertising investment.')
  hiokiChallenge = replaceBlockText(hiokiChallenge, '0f92a0bc2a95',
    'High Horse has managed approximately ₹20.9 lakh in Google Ads spend and generated',
    'High Horse has managed the Google Ads programme and generated')

  // Block 7dc033cdafce
  console.log('HIOKI [7dc033cdafce]:')
  console.log('  BEFORE: With approximately ₹20.9 lakh in Google Ads spend, budget allocation became an important part of the account-management strategy.')
  console.log('  AFTER:  With a meaningful Google Ads investment, budget allocation became an important part of the account-management strategy.')
  hiokiChallenge = replaceBlockText(hiokiChallenge, '7dc033cdafce',
    'With approximately ₹20.9 lakh in Google Ads spend, budget',
    'With a meaningful Google Ads investment, budget')

  // Block 0a399f8b3313
  console.log('HIOKI [0a399f8b3313]:')
  console.log('  BEFORE: ₹20.9 Lakh+ Google Ads Spend Managed: Approximately ₹20.9 lakh invested through the managed Google Ads programme.')
  console.log('  AFTER:  Significant Google Ads Budget Managed: Ongoing investment managed through a structured Google Ads programme.')
  hiokiChallenge = replaceBlockText(hiokiChallenge, '0a399f8b3313',
    '₹20.9 Lakh+ Google Ads Spend Managed: Approximately ₹20.9 lakh invested through the managed Google Ads programme.',
    'Significant Google Ads Budget Managed: Ongoing investment managed through a structured Google Ads programme.')

  await client.patch(hioki._id).set({ challenge: hiokiChallenge }).commit()
  console.log('✓ HIOKI patched\n')

  // ═══════════════════════════════════════════════════════════════
  // FECH — remove $42, 35%, $59.70, and "ROAS 3X" from clientName
  // ═══════════════════════════════════════════════════════════════
  const fech = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "fech-moving-cleaning"][0]{ _id, clientName, challenge, results }`
  )

  let fechChallenge = fech.challenge

  // Block cd7cddd82e0b — 35%
  console.log('FECH [cd7cddd82e0b]:')
  console.log('  BEFORE: ✅ Ad spend reduced by 35%, without sacrificing lead volume or quality.')
  console.log('  AFTER:  ✅ Ad spend reduced significantly, without sacrificing lead volume or quality.')
  fechChallenge = replaceBlockText(fechChallenge, 'cd7cddd82e0b',
    'Ad spend reduced by 35%, without',
    'Ad spend reduced significantly, without')

  // Block 052a355bd92a — $42
  console.log('FECH [052a355bd92a]:')
  console.log('  BEFORE: ✅ Cost per conversion dropped to just $42, improving budget efficiency.')
  console.log('  AFTER:  ✅ Cost per conversion dropped substantially, improving budget efficiency.')
  fechChallenge = replaceBlockText(fechChallenge, '052a355bd92a',
    'Cost per conversion dropped to just $42, improving',
    'Cost per conversion dropped substantially, improving')

  // Block f762593a8694 — ROAS 3X
  console.log('FECH [f762593a8694]:')
  console.log('  BEFORE: ✅ Return on Ad Spend (ROAS) increased 3X, with no increase in advertising budget.')
  console.log('  AFTER:  ✅ Return on Ad Spend improved meaningfully, with no increase in advertising budget.')
  fechChallenge = replaceBlockText(fechChallenge, 'f762593a8694',
    'Return on Ad Spend (ROAS) increased 3X, with',
    'Return on Ad Spend improved meaningfully, with')

  // Results r3 — $59.70
  console.log('FECH results[r3]:')
  console.log('  BEFORE: { value: "$59.70", label: "efficient cost per conversion" }')
  console.log('  AFTER:  { value: "Low", label: "cost per conversion maintained" }')
  const fechResults = (fech.results || []).map((r: any) => {
    if (r._key === 'r3') return { ...r, value: 'Low', label: 'cost per conversion maintained' }
    return r
  })

  // clientName — remove "ROAS 3X"
  console.log('FECH clientName:')
  console.log('  BEFORE: Boosting ROAS 3X for FECH Moving & Cleaning Company')
  console.log('  AFTER:  Boosting Paid Search Performance for FECH Moving & Cleaning Company')

  await client.patch(fech._id).set({
    challenge: fechChallenge,
    results: fechResults,
    clientName: 'Boosting Paid Search Performance for FECH Moving & Cleaning Company',
  }).commit()
  console.log('✓ FECH patched\n')

  // ═══════════════════════════════════════════════════════════════
  // QIQI — remove ROAS multipliers
  // ═══════════════════════════════════════════════════════════════
  const qiqi = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "qiqi-building-a-fashion-first-e-commerce-experience-and-driving-growth-through-performance"][0]{ _id, challenge }`
  )

  let qiqiChallenge = qiqi.challenge

  // Block bdfcf8b7b11e
  console.log('QIQI [bdfcf8b7b11e]:')
  console.log('  BEFORE: Up to 7X ROAS: The campaigns achieved a peak return on ad spend of 7X on one occasion.')
  console.log('  AFTER:  Strong Peak ROAS: The campaigns achieved a strong peak return on ad spend during the engagement.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, 'bdfcf8b7b11e',
    'Up to 7X ROAS: The campaigns achieved a peak return on ad spend of 7X on one occasion.',
    'Strong Peak ROAS: The campaigns achieved a strong peak return on ad spend during the engagement.')

  // Block 11d14f9a1e2a
  console.log('QIQI [11d14f9a1e2a]:')
  console.log('  BEFORE: Consistent 5X ROAS: Advertising performance consistently remained around the 5X ROAS mark.')
  console.log('  AFTER:  Consistent ROAS: Advertising performance consistently delivered positive returns throughout the engagement.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, '11d14f9a1e2a',
    'Consistent 5X ROAS: Advertising performance consistently remained around the 5X ROAS mark.',
    'Consistent ROAS: Advertising performance consistently delivered positive returns throughout the engagement.')

  // Block 5edc72e2751e
  console.log('QIQI [5edc72e2751e]:')
  console.log('  BEFORE: This meant that the campaigns generated approximately ₹5 in attributed revenue for every ₹1 spent on advertising during periods of consistent 5X ROAS, with the best-performing instance reaching approximately ₹7 for every ₹1 spent.')
  console.log('  AFTER:  The campaigns consistently generated strong attributed revenue relative to advertising spend, with peak periods delivering even higher returns.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, '5edc72e2751e',
    'This meant that the campaigns generated approximately ₹5 in attributed revenue for every ₹1 spent on advertising during periods of consistent 5X ROAS, with the best-performing instance reaching approximately ₹7 for every ₹1 spent.',
    'The campaigns consistently generated strong attributed revenue relative to advertising spend, with peak periods delivering even higher returns.')

  // Block 2d10c15cb062
  console.log('QIQI [2d10c15cb062]:')
  console.log('  BEFORE: Up to 7X ROAS: Achieved a peak return on advertising investment.')
  console.log('  AFTER:  Strong Peak ROAS: Achieved a strong peak return on advertising investment.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, '2d10c15cb062',
    'Up to 7X ROAS: Achieved a peak return on advertising investment.',
    'Strong Peak ROAS: Achieved a strong peak return on advertising investment.')

  // Block 4f08bb057112
  console.log('QIQI [4f08bb057112]:')
  console.log('  BEFORE: Consistent 5X ROAS: Maintained approximately 5X ROAS consistently through Meta Ads campaigns.')
  console.log('  AFTER:  Consistent ROAS: Maintained consistently positive returns through Meta Ads campaigns.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, '4f08bb057112',
    'Consistent 5X ROAS: Maintained approximately 5X ROAS consistently through Meta Ads campaigns.',
    'Consistent ROAS: Maintained consistently positive returns through Meta Ads campaigns.')

  // Block c76b3a5480e5
  console.log('QIQI [c76b3a5480e5]:')
  console.log('  BEFORE: ...achieving up to 7X ROAS and consistently maintaining approximately 5X ROAS.')
  console.log('  AFTER:  ...achieving strong and consistently positive returns on advertising spend.')
  qiqiChallenge = replaceBlockText(qiqiChallenge, 'c76b3a5480e5',
    'achieving up to 7X ROAS and consistently maintaining approximately 5X ROAS.',
    'achieving strong and consistently positive returns on advertising spend.')

  await client.patch(qiqi._id).set({ challenge: qiqiChallenge }).commit()
  console.log('✓ QIQI patched\n')

  console.log('All Sanity documents patched.')
}

main()
