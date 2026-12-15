import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'comparisonPage',
  title: 'Tool Comparison Page',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      description: 'URL path under /compare/, e.g. "zoho-cliq-vs-slack"',
    }),
    defineField({name: 'bannerImage', title: 'Creative banner image', type: 'image', options: {hotspot: true}, description: 'Upload a 1600×900 (16:9) graphic. Displayed in the hero section.'}),
    defineField({name: 'bannerAlt', title: 'Banner alt text', type: 'string', description: 'Descriptive alt text for the banner image.'}),
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
    defineField({name: 'category', title: 'Category', type: 'string', validation: (Rule) => Rule.required(), description: 'e.g. "Team Communication Tool", "UI/UX Design Tool"'}),

    // ── Tool A ───────────────────────────────────────────────────
    defineField({name: 'toolAName', title: 'Tool A — Name', type: 'string', validation: (Rule) => Rule.required(), group: 'toolA'}),
    defineField({name: 'toolALogo', title: 'Tool A — Logo', type: 'image', options: {hotspot: true}, group: 'toolA'}),
    defineField({name: 'toolAOverview', title: 'Tool A — Overview paragraphs', type: 'array', of: [{type: 'text', rows: 4}], group: 'toolA'}),
    defineField({name: 'toolATag', title: 'Tool A — Best suited for (tag)', type: 'string', group: 'toolA'}),

    // ── Tool B ───────────────────────────────────────────────────
    defineField({name: 'toolBName', title: 'Tool B — Name', type: 'string', validation: (Rule) => Rule.required(), group: 'toolB'}),
    defineField({name: 'toolBLogo', title: 'Tool B — Logo', type: 'image', options: {hotspot: true}, group: 'toolB'}),
    defineField({name: 'toolBOverview', title: 'Tool B — Overview paragraphs', type: 'array', of: [{type: 'text', rows: 4}], group: 'toolB'}),
    defineField({name: 'toolBTag', title: 'Tool B — Best suited for (tag)', type: 'string', group: 'toolB'}),

    // ── Comparison table ─────────────────────────────────────────
    defineField({name: 'tableIntroHeading', title: 'Table intro heading (optional override)', type: 'string', group: 'comparison', description: 'Leave empty to use default: "{A} vs {B}: A Detailed Comparison of Features and Capabilities"'}),
    defineField({name: 'tableIntroText', title: 'Table intro text', type: 'text', rows: 4, group: 'comparison'}),
    defineField({
      name: 'tableRows',
      title: 'Comparison table rows',
      type: 'array',
      group: 'comparison',
      of: [{
        type: 'object',
        fields: [
          defineField({name: 'feature', title: 'Feature / Activity', type: 'string', validation: (Rule) => Rule.required()}),
          defineField({name: 'toolAText', title: 'Tool A text', type: 'text', rows: 3}),
          defineField({name: 'toolBText', title: 'Tool B text', type: 'text', rows: 3}),
          defineField({name: 'groupLabel', title: 'Group label (optional)', type: 'string', description: 'If set, this row starts a new visual group section'}),
        ],
        preview: {select: {title: 'feature', subtitle: 'groupLabel'}},
      }],
    }),
    defineField({name: 'pricingNote', title: 'Pricing note (below table)', type: 'text', rows: 3, group: 'comparison'}),

    // ── Conclusion ───────────────────────────────────────────────
    defineField({name: 'conclusionHeading', title: 'Conclusion heading (optional override)', type: 'string', group: 'conclusion', description: 'Leave empty to use default: "Conclusion: {A} vs {B} – Which Is the Right Choice for Your Business?"'}),
    defineField({name: 'conclusionOpenText', title: 'Conclusion opening text', type: 'text', rows: 4, group: 'conclusion'}),
    defineField({name: 'conclusionToolAText', title: 'Conclusion — Tool A verdict', type: 'text', rows: 4, group: 'conclusion'}),
    defineField({name: 'conclusionToolATake', title: 'Conclusion — Tool A "choose if" callout', type: 'text', rows: 3, group: 'conclusion'}),
    defineField({name: 'conclusionToolBText', title: 'Conclusion — Tool B verdict', type: 'text', rows: 4, group: 'conclusion'}),
    defineField({name: 'conclusionToolBTake', title: 'Conclusion — Tool B "choose if" callout', type: 'text', rows: 3, group: 'conclusion'}),
    defineField({name: 'conclusionCloseText', title: 'Conclusion closing text (checkmark bar)', type: 'text', rows: 3, group: 'conclusion'}),

    // ── Extra image alt texts ────────────────────────────────────
    defineField({name: 'imageAlts', title: 'Additional image alt texts (in order)', type: 'array', of: [{type: 'string'}]}),
  ],
  groups: [
    {name: 'toolA', title: 'Tool A'},
    {name: 'toolB', title: 'Tool B'},
    {name: 'comparison', title: 'Comparison Table'},
    {name: 'conclusion', title: 'Conclusion'},
  ],
  preview: {
    select: {a: 'toolAName', b: 'toolBName'},
    prepare({a, b}) {
      return {title: `${a || '…'} vs ${b || '…'}`, subtitle: 'Tool Comparison'}
    },
  },
})
