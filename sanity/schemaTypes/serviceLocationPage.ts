import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'serviceLocationPage',
  title: 'Service Location Page',
  type: 'document',
  fields: [
    defineField({name: 'service', title: 'Service name', type: 'string', validation: (Rule) => Rule.required(), description: 'e.g. "SEO Services"'}),
    defineField({name: 'location', title: 'Location', type: 'string', validation: (Rule) => Rule.required(), description: 'e.g. "Rajouri Garden" or "Delhi"'}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: (doc: any) => `${doc.service || 'seo-services'}-in-${doc.location || ''}`, maxLength: 120},
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),

    // ── Hero ──────────────────────────────────────────────────────
    defineField({name: 'heroEyebrow', title: 'Hero eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroHeadline', title: 'Hero headline', type: 'string', group: 'hero', description: 'Use {service} and {location} as placeholders.'}),
    defineField({name: 'heroHighlight', title: 'Highlighted text in headline', type: 'string', group: 'hero'}),
    defineField({name: 'heroParagraphs', title: 'Hero paragraphs', type: 'array', of: [{type: 'text', rows: 3}], group: 'hero'}),
    defineField({name: 'heroPoints', title: 'Hero bullet points', type: 'array', of: [{type: 'string'}], group: 'hero'}),
    defineField({name: 'heroCtaText', title: 'Hero CTA text', type: 'string', group: 'hero'}),
    defineField({name: 'heroPhoneCtaText', title: 'Hero phone CTA text', type: 'string', group: 'hero'}),
    defineField({name: 'heroPhoneNumber', title: 'Hero phone number', type: 'string', group: 'hero'}),
    defineField({name: 'formButtonText', title: 'Form button text', type: 'string', group: 'hero'}),

    // ── Why High Horse (Section 3) ───────────────────────────────
    defineField({name: 'whyEyebrow', title: 'Why section eyebrow', type: 'string', group: 'why'}),
    defineField({name: 'whyHeading', title: 'Why section heading', type: 'string', group: 'why'}),
    defineField({name: 'whyParagraphs', title: 'Why section paragraphs', type: 'array', of: [{type: 'text', rows: 4}], group: 'why'}),
    defineField({name: 'whyImage', title: 'Why section image', type: 'image', options: {hotspot: true}, group: 'why'}),

    // ── SEO Process (Section 4) ──────────────────────────────────
    defineField({name: 'processEyebrow', title: 'Process eyebrow', type: 'string', group: 'process'}),
    defineField({name: 'processHeading', title: 'Process heading', type: 'string', group: 'process'}),
    defineField({name: 'processSubtext', title: 'Process subtext', type: 'text', rows: 3, group: 'process'}),
    defineField({
      name: 'processSteps',
      title: 'Process steps',
      type: 'array',
      group: 'process',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'title', title: 'Step title', type: 'string'}),
          defineField({name: 'body', title: 'Step description', type: 'text', rows: 3}),
        ],
      }],
    }),

    // ── Right Choice / Differentiators (Section 5) ───────────────
    defineField({name: 'choiceEyebrow', title: 'Choice section eyebrow', type: 'string', group: 'choice'}),
    defineField({name: 'choiceHeading', title: 'Choice section heading', type: 'string', group: 'choice'}),
    defineField({name: 'choiceSubtext', title: 'Choice section subtext', type: 'text', rows: 3, group: 'choice'}),
    defineField({name: 'differentiators', title: 'Differentiators', type: 'array', of: [{type: 'string'}], group: 'choice'}),
    defineField({
      name: 'projectShowcases',
      title: 'Project showcases',
      type: 'array',
      group: 'choice',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'title', title: 'Project title', type: 'string'}),
          defineField({name: 'image', title: 'Screenshot image', type: 'image', options: {hotspot: true}}),
          defineField({name: 'alt', title: 'Image alt text', type: 'string'}),
          defineField({name: 'campaignType', title: 'Campaign type', type: 'string'}),
          defineField({name: 'metricLabel', title: 'Metric label', type: 'string'}),
          defineField({name: 'metricValue', title: 'Metric value', type: 'string'}),
        ],
      }],
    }),

    // ── SEO Services (Section 6) ─────────────────────────────────
    defineField({name: 'servicesHeading', title: 'Services section heading', type: 'string', group: 'services'}),
    defineField({name: 'servicesSubtext', title: 'Services section subtext', type: 'text', rows: 3, group: 'services'}),
    defineField({
      name: 'serviceCards',
      title: 'Service cards',
      type: 'array',
      group: 'services',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'title', title: 'Title', type: 'string'}),
          defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
          defineField({name: 'svgPath', title: 'SVG icon path', type: 'text', rows: 2, description: 'SVG path data for the icon'}),
          defineField({name: 'featured', title: 'Featured (large card)', type: 'boolean'}),
        ],
      }],
    }),
    defineField({
      name: 'servicesAdditionalBlocks',
      title: 'Additional content blocks (below service cards)',
      type: 'array',
      group: 'services',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'heading', title: 'Heading', type: 'string'}),
          defineField({name: 'body', title: 'Body text', type: 'text', rows: 4}),
          defineField({name: 'bullets', title: 'Bullet points', type: 'array', of: [{type: 'string'}]}),
          defineField({name: 'isSubheading', title: 'Sub-heading (smaller text)', type: 'boolean', initialValue: false}),
        ],
        preview: {select: {title: 'heading'}},
      }],
    }),
    defineField({name: 'servicesAdditionalCta', title: 'Additional content CTA text', type: 'string', group: 'services'}),

    // ── Industries (Section 7) ───────────────────────────────────
    defineField({name: 'industriesEyebrow', title: 'Industries eyebrow', type: 'string', group: 'industries'}),
    defineField({name: 'industriesHeading', title: 'Industries heading', type: 'string', group: 'industries'}),
    defineField({name: 'industriesParagraphs', title: 'Industries paragraphs', type: 'array', of: [{type: 'text', rows: 3}], group: 'industries'}),
    defineField({name: 'industries', title: 'Industry list', type: 'array', of: [{type: 'string'}], group: 'industries'}),

    // ── FAQs (Section 9) ─────────────────────────────────────────
    defineField({name: 'faqHeading', title: 'FAQ heading', type: 'string', group: 'faq'}),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      group: 'faq',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'question', title: 'Question', type: 'string'}),
          defineField({name: 'answer', title: 'Answer', type: 'text', rows: 4}),
        ],
        preview: {
          select: {title: 'question'},
        },
      }],
    }),
  ],
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'why', title: 'Why High Horse'},
    {name: 'process', title: 'SEO Process'},
    {name: 'choice', title: 'Right Choice'},
    {name: 'services', title: 'SEO Services'},
    {name: 'industries', title: 'Industries'},
    {name: 'faq', title: 'FAQ'},
  ],
  preview: {
    select: {title: 'service', subtitle: 'location'},
    prepare({title, subtitle}) {
      return {title: `${title || 'Service'} in ${subtitle || '…'}`, subtitle: 'Location Page'}
    },
  },
})
