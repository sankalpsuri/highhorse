import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'portfolioShowcaseSection',
  title: 'Portfolio Showcase Section',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'heading', title: 'Heading', type: 'string'}),
    defineField({name: 'subtext', title: 'Subtext', type: 'text', rows: 3}),
    defineField({name: 'headerLayout', title: 'Header layout', type: 'string', options: {list: [{title: 'Stacked', value: 'stacked'}, {title: 'Split', value: 'split'}]}}),
    defineField({name: 'background', title: 'Background', type: 'string', options: {list: [{title: 'Default', value: 'default'}, {title: 'White', value: 'white'}]}, initialValue: 'default'}),
    defineField({
      name: 'items',
      title: 'Portfolio items',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'tag', title: 'Tag', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
            defineField({name: 'image', title: 'Cover image', type: 'image', options: {hotspot: true}}),
            defineField({name: 'link', title: 'Link URL', type: 'string'}),
          ],
          preview: {
            select: {title: 'title'},
            prepare({title}) {
              return {title: title || 'Item'}
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {title: title || 'Portfolio Showcase', subtitle: 'Portfolio Showcase'}
    },
  },
})
