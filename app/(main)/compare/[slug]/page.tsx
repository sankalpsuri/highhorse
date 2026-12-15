import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Script from 'next/script'
import { sanityFetch } from '@/lib/sanity/client'
import { comparisonPageQuery, comparisonPageSlugsQuery } from '@/lib/sanity/queries'
import { ComparisonPage } from '@/components/comparison-page'

const SITE_URL = 'https://highhorse.in'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const pages = await sanityFetch<{ slug: string }[]>(comparisonPageSlugsQuery)
  return pages
    .filter((p) => p.slug && !/\s/.test(p.slug))
    .map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await sanityFetch<any>(comparisonPageQuery, { slug })
  if (!data) return {}

  const title = data.seo?.metaTitle || `${data.toolAName} vs ${data.toolBName} | High Horse`
  const description = data.seo?.metaDescription || ''

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/compare/${data.slug}` },
    ...(data.seo?.noIndex && { robots: { index: false, follow: false } }),
  }
}

function buildBreadcrumbJsonLd(data: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${data.toolAName} vs ${data.toolBName}`,
        item: `${SITE_URL}/compare/${data.slug}`,
      },
    ],
  }
}

export default async function CompareSlugPage({ params }: Props) {
  const { slug } = await params
  const data = await sanityFetch<any>(comparisonPageQuery, { slug })
  if (!data) notFound()

  const breadcrumb = buildBreadcrumbJsonLd(data)

  return (
    <>
      <Script
        id="comparison-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ComparisonPage data={data} />
    </>
  )
}
