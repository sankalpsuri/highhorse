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

function extractText(blocks: any[]): string[] {
  if (!blocks || !Array.isArray(blocks)) return []
  return blocks
    .filter((b: any) => b._type === 'block')
    .map((b: any) => {
      const text = (b.children || []).map((c: any) => c.text || '').join('')
      return `[${b._key}] ${text}`
    })
}

async function main() {
  // HIOKI
  const hioki = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "hioki-india-scaling-qualified-b2b-leads-through-high-intent-google-ads"][0]{ _id, challenge, results }`
  )
  console.log('=== HIOKI (_id: ' + hioki._id + ') ===')
  const hiokiLines = extractText(hioki.challenge)
  for (const line of hiokiLines) {
    if (line.includes('20.9') || line.includes('lakh')) console.log('  MATCH: ' + line)
  }
  console.log('  Results:', JSON.stringify(hioki.results))

  // FECH
  const fech = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "fech-moving-cleaning"][0]{ _id, clientName, challenge, results }`
  )
  console.log('\n=== FECH (_id: ' + fech._id + ') ===')
  const fechLines = extractText(fech.challenge)
  for (const line of fechLines) {
    if (line.includes('42') || line.includes('59') || line.includes('35%') || line.includes('ROAS')) console.log('  MATCH: ' + line)
  }
  console.log('  Results:', JSON.stringify(fech.results))

  // QIQI
  const qiqi = await client.fetch(
    `*[_type == "caseStudy" && slug.current == "qiqi-building-a-fashion-first-e-commerce-experience-and-driving-growth-through-performance"][0]{ _id, challenge, results, summary, seo }`
  )
  console.log('\n=== QIQI (_id: ' + qiqi._id + ') ===')
  const qiqiLines = extractText(qiqi.challenge)
  for (const line of qiqiLines) {
    if (line.includes('ROAS') || line.includes('7X') || line.includes('5X') || line.includes('₹5') || line.includes('₹1')) console.log('  MATCH: ' + line)
  }
  console.log('  Results:', JSON.stringify(qiqi.results))
  console.log('  Summary:', qiqi.summary)
  console.log('  SEO:', JSON.stringify(qiqi.seo))

  // Also check FECH clientName (has "ROAS" in it)
  console.log('\n=== FECH clientName ===')
  console.log('  ' + fech.clientName)
}

main()
