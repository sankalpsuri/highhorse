import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Script from 'next/script'
import { sanityFetch } from '@/lib/sanity/client'
import {
  servicePageQuery,
  caseStudyQuery,
  industryPageQuery,
  serviceLocationPageQuery,
  servicePageSlugsQuery,
  caseStudySlugsQuery,
  industryPageSlugsQuery,
  serviceLocationPageSlugsQuery,
} from '@/lib/sanity/queries'
import { ServicePage } from '@/components/service-page'
import { CaseStudyPage } from '@/components/case-study-page'
import { IndustryPage } from '@/components/industry-page'
import { ServiceLocationPage } from '@/components/service-location-page'
import { WebDevServicePage } from '@/components/web-dev-service-page'

const SITE_URL = 'https://highhorse.in'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const [services, caseStudies, industries, serviceLocations] = await Promise.all([
    sanityFetch<{ slug: string }[]>(servicePageSlugsQuery),
    sanityFetch<{ slug: string }[]>(caseStudySlugsQuery),
    sanityFetch<{ slug: string }[]>(industryPageSlugsQuery),
    sanityFetch<{ slug: string }[]>(serviceLocationPageSlugsQuery),
  ])

  return [...services, ...caseStudies, ...industries, ...serviceLocations]
    .filter((item) => item.slug && !/\s/.test(item.slug))
    .map((item) => ({
      slug: item.slug,
    }))
}

async function fetchPageData(slug: string) {
  const service = await sanityFetch<any>(servicePageQuery, { slug })
  if (service) return { type: 'service' as const, data: service }

  const serviceLocation = await sanityFetch<any>(serviceLocationPageQuery, { slug })
  if (serviceLocation) return { type: 'serviceLocation' as const, data: serviceLocation }

  const caseStudy = await sanityFetch<any>(caseStudyQuery, { slug })
  if (caseStudy) return { type: 'caseStudy' as const, data: caseStudy }

  const industry = await sanityFetch<any>(industryPageQuery, { slug })
  if (industry) return { type: 'industry' as const, data: industry }

  return null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const result = await fetchPageData(slug)
  if (!result) return {}

  if (result.type === 'serviceLocation') {
    const d = result.data
    const title = d.seo?.metaTitle || `SEO Services in ${d.location} | High Horse`
    const description = d.seo?.metaDescription || `High Horse offers ${d.service} for businesses in ${d.location}. Get a quote from a senior team focused on enquiries and measurable growth.`
    return {
      title,
      description,
      alternates: { canonical: `${SITE_URL}/${d.slug}` },
      ...(d.seo?.noIndex && { robots: { index: false, follow: false } }),
    }
  }

  const slug_val = result.data.slug || slug
  const seo = result.data.seo
  const title = seo?.metaTitle || result.data.title || result.data.clientName
  const description = seo?.metaDescription || result.data.summary || ''

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${slug_val}` },
    ...(seo?.noIndex && { robots: { index: false, follow: false } }),
  }
}

function buildJsonLd(data: any) {
  const faqs = data.faqs || []
  const jsonLd: object[] = []

  if (faqs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f: any) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  jsonLd.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: `${data.service} in ${data.location}`, item: `${SITE_URL}/${data.slug}` },
    ],
  })

  return jsonLd
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params
  const result = await fetchPageData(slug)
  if (!result) notFound()

  switch (result.type) {
    case 'service': {
      const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: result.data.title, item: `${SITE_URL}/${slug}` },
        ],
      }
      const component = slug === 'high-conversion-website-development-services'
        ? <WebDevServicePage data={result.data} />
        : <ServicePage data={result.data} />
      return (
        <>
          <Script
            id="service-breadcrumb-jsonld"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
          />
          {component}
        </>
      )
    }
    case 'serviceLocation': {
      const jsonLd = buildJsonLd(result.data)
      return (
        <>
          {jsonLd.map((ld, i) => (
            <Script
              key={i}
              id={`json-ld-${i}`}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
            />
          ))}
          <ServiceLocationPage data={result.data} />
        </>
      )
    }
    case 'caseStudy':
      return <CaseStudyPage data={result.data} />
    case 'industry':
      return <IndustryPage data={result.data} />
  }
}
