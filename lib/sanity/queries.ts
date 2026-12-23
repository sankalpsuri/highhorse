import { groq } from 'next-sanity'

// ── Slugs for generateStaticParams ─────────────────────────────

export const servicePageSlugsQuery = groq`
  *[_type == "servicePage"]{ "slug": slug.current }
`

export const caseStudySlugsQuery = groq`
  *[_type == "caseStudy"]{ "slug": slug.current }
`

export const industryPageSlugsQuery = groq`
  *[_type == "industryPage"]{ "slug": slug.current }
`

export const serviceLocationPageSlugsQuery = groq`
  *[_type == "serviceLocationPage"]{ "slug": slug.current }
`

export const blogPostSlugsQuery = groq`
  *[_type == "blogPost"]{ "slug": slug.current }
`

export const comparisonPageSlugsQuery = groq`
  *[_type == "comparisonPage"]{ "slug": slug.current }
`

// ── Single-document queries ────────────────────────────────────

export const servicePageQuery = groq`
  *[_type == "servicePage" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    section,
    summary,
    accentStyle,
    pageBuilder[]{
      _type,
      _key,
      _type == "heroSection" => {
        badgeText,
        badgeStyle,
        eyebrowText,
        eyebrowDotColor,
        heroWidget,
        heroBackground,
        headline,
        headlineHighlights,
        subheadline,
        ctaText,
        ctaLink,
        secondaryCtaText,
        secondaryCtaLink,
        relatedServiceTags[]{ _key, label, href },
        heroImage{ ..., asset-> },
        textAlign,
        mobileImageSquare
      },
      _type == "textImageSection" => {
        eyebrow,
        heading,
        headingBordered,
        bodyText,
        bullets,
        bulletStyle,
        closingText,
        ctaText,
        ctaLink,
        ctaStyle,
        image{ ..., asset-> },
        imagePosition,
        imageStyle,
        background
      },
      _type == "cardGridSection" => {
        eyebrow,
        heading,
        subtext,
        subtextParagraphs,
        listLabel,
        closingText,
        showGlow,
        darkCardStyle,
        cardContainerStyle,
        headerLayout,
        style,
        background,
        columns,
        tintStyle,
        ctaText,
        ctaLink,
        cards[]{
          _key,
          icon{ ..., asset-> },
          svgPath,
          tag,
          title,
          description,
          badgeColor,
          listLabel,
          bullets
        }
      },
      _type == "ctaSection" => {
        heading,
        bodyText,
        ctaText,
        ctaLink,
        secondaryCtaText,
        secondaryCtaLink,
        variant,
        textAlign
      },
      _type == "statsSection" => {
        eyebrow,
        heading,
        bodyText,
        layout,
        theme,
        background,
        warningText,
        stats[]{ _key, value, label, isPlaceholder }
      },
      _type == "processStepsSection" => {
        eyebrow,
        heading,
        headingBordered,
        subtext,
        headerLayout,
        background,
        containerStyle,
        columns,
        steps[]{ _key, stepTitle, stepDescription }
      },
      _type == "imageGallerySection" => {
        heading,
        bodyText,
        images[]{ _key, image{ ..., asset-> }, caption }
      },
      _type == "clientProofSection" => {
        heading,
        bodyText
      },
      _type == "portfolioMasonryGrid" => {
        heading,
        subtext,
        items[]{ _key, image{ ..., asset-> }, badgeText, mediaType }
      },
      _type == "challengeGridSection" => {
        eyebrow,
        layout,
        headerLayout,
        background,
        cardStyle,
        heading,
        subtext,
        descriptionParagraphs,
        splitStyle,
        cardHeader,
        closingText,
        ctaText,
        ctaLink,
        challenges,
        cardColors
      },
      _type == "checklistSection" => {
        layout,
        heading,
        subtext,
        items,
        image{ ..., asset-> },
        imagePosition
      },
      _type == "portfolioShowcaseSection" => {
        eyebrow,
        heading,
        subtext,
        headerLayout,
        background,
        items[]{ _key, tag, title, description, image{ ..., asset-> }, link }
      },
      _type == "techSliderSection" => {
        eyebrow,
        heading,
        subtext,
        headerLayout,
        logos[]{ _key, name, image{ ..., asset-> }, displayText, bgColor, textColor }
      },
      _type == "caseStudyCardsSection" => {
        eyebrow,
        heading,
        subtext,
        headerLayout,
        background,
        variant,
        cards[]{ _key, clientName, badgeColor, resultChartImage{ ..., asset-> }, results }
      },
      _type == "videoShowcaseSection" => {
        eyebrow,
        heading,
        subtext,
        videoUrl,
        videoFile{ asset->{ url } },
        posterImage{ ..., asset-> }
      }
    },
    expertCtaLabel,
    faqHeading,
    faqEyebrow,
    faqBackground,
    caseStudiesHeading,
    caseStudiesSubtext,
    relatedCaseStudies[]{
      _key,
      metricsFilterTag,
      overrideMetrics[]{ value, label },
      caseStudy->{ clientName, "slug": slug.current, industry, summary, logo{ ..., asset-> }, coverImage{ ..., asset-> }, resultImages[]{ ..., asset-> }, results[]{ value, label }, proofImage{ ..., asset-> } }
    },
    relatedFaqs[]->{ _id, question, answer, order },
    seo
  }
`

export const caseStudyQuery = groq`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    _id,
    clientName,
    "slug": slug.current,
    logo{ ..., asset-> },
    coverImage{ ..., asset-> },
    resultImages[]{ ..., asset-> },
    industry,
    summary,
    challenge,
    solution,
    results[]{ value, label },
    testimonial{ quote, personName, personRole },
    relatedServices[]->{ title, "slug": slug.current, summary },
    publishedAt,
    seo,
    "otherCaseStudies": *[_type == "caseStudy" && slug.current != $slug] | order(coalesce(displayOrder, 9999) asc, publishedAt desc)[0...3]{
      _id,
      clientName,
      "slug": slug.current,
      summary,
      coverImage{ ..., asset-> }
    }
  }
`

export const industryPageQuery = groq`
  *[_type == "industryPage" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    heroHeadline,
    heroSubheadline,
    overview,
    challenges[]{ challengeTitle, challengeDescription },
    body,
    relatedServices[]->{ title, "slug": slug.current, summary },
    relatedCaseStudies[]->{ clientName, "slug": slug.current, industry, summary, logo{ ..., asset-> }, coverImage{ ..., asset-> }, resultImages[]{ ..., asset-> }, results[]{ value, label } },
    ctaText,
    seo
  }
`

export const serviceLocationPageQuery = groq`
  *[_type == "serviceLocationPage" && slug.current == $slug][0]{
    _id,
    service,
    location,
    "slug": slug.current,
    heroEyebrow,
    heroHeadline,
    heroHighlight,
    heroParagraphs,
    heroPoints,
    heroCtaText,
    heroPhoneCtaText,
    heroPhoneNumber,
    formButtonText,
    whyEyebrow,
    whyHeading,
    whyParagraphs,
    whyImage{ ..., asset-> },
    processEyebrow,
    processHeading,
    processSubtext,
    processSteps[]{ _key, title, body },
    choiceEyebrow,
    choiceHeading,
    choiceSubtext,
    differentiators,
    projectShowcases[]{ _key, title, image{ ..., asset-> }, alt, campaignType, metricLabel, metricValue },
    servicesHeading,
    servicesSubtext,
    serviceCards[]{ _key, title, description, svgPath, featured },
    servicesAdditionalBlocks[]{ _key, heading, body, bullets, isSubheading },
    servicesAdditionalCta,
    industriesEyebrow,
    industriesHeading,
    industriesParagraphs,
    industries,
    faqHeading,
    faqs[]{ _key, question, answer },
    seo,
    "serviceDefaults": *[_type == "serviceImageDefaults" && serviceName == ^.service][0]{
      whyImage{ ..., asset-> },
      showcaseImage1{ ..., asset-> },
      showcaseImage2{ ..., asset-> }
    }
  }
`

export const blogPostQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    author->{ name, role, image{ ..., asset-> } },
    mainImage{ ..., asset-> },
    categories,
    publishedAt,
    excerpt,
    body,
    seo
  }
`

export const comparisonPageQuery = groq`
  *[_type == "comparisonPage" && slug.current == $slug][0]{
    _id,
    "slug": slug.current,
    category,
    toolAName,
    toolALogo{ ..., asset-> },
    toolAOverview,
    toolATag,
    toolBName,
    toolBLogo{ ..., asset-> },
    toolBOverview,
    toolBTag,
    bannerImage{ ..., asset-> },
    bannerAlt,
    tableIntroHeading,
    tableIntroText,
    tableRows[]{ _key, feature, toolAText, toolBText, groupLabel },
    pricingNote,
    conclusionHeading,
    conclusionOpenText,
    conclusionToolAText,
    conclusionToolATake,
    conclusionToolBText,
    conclusionToolBTake,
    conclusionCloseText,
    imageAlts,
    seo
  }
`

// ── Listing queries ────────────────────────────────────────────

export const caseStudiesListingQuery = groq`
  *[_type == "caseStudy"] | order(coalesce(displayOrder, 9999) asc, publishedAt desc){
    _id,
    clientName,
    "slug": slug.current,
    industry,
    summary,
    logo{ ..., asset->, "aspectRatio": asset->metadata.dimensions.aspectRatio },
    coverImage{ ..., asset-> },
    results[]{ value, label }
  }
`

export const blogListingQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    mainImage{ ..., asset-> },
    categories,
    publishedAt,
    excerpt,
    "bodyExcerpt": pt::text(body[_type == "block"][0..2]),
    author->{ name, image{ ..., asset-> } }
  }
`

// ── FAQs by page ───────────────────────────────────────────────

export const faqsByPageQuery = groq`
  *[_type == "faq" && $pageId in relatedPages[]._ref] | order(order asc){
    _id,
    question,
    answer,
    category
  }
`

// ── All FAQs (for /faq listing page) ──────────────────────────

export const allFaqsQuery = groq`
  *[_type == "faq"] | order(order asc){
    _id,
    question,
    answer,
    category
  }
`

// ── Homepage sections ─────────────────────────────────────────

export const homeFeaturedCaseStudiesQuery = groq`
  *[_type == "caseStudy" && featured == true] | order(coalesce(displayOrder, 9999) asc, publishedAt desc)[0...9]{
    _id,
    clientName,
    "slug": slug.current,
    industry,
    summary,
    coverImage{ ..., asset-> }
  }
`

export const homeGeneralFaqsQuery = groq`
  *[_type == "faq" && category == "general"] | order(order asc){
    _id,
    question,
    answer
  }
`
