import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'serviceImageDefaults',
  title: 'Service Image Defaults',
  type: 'document',
  description: 'Shared images for all location pages of a service. Change an image here and every location page for that service picks it up.',
  fields: [
    defineField({
      name: 'serviceName',
      title: 'Service name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Must match the "service" field on the location pages exactly (e.g. "SEO Services").',
    }),
    defineField({
      name: 'whyImage',
      title: 'Why section image',
      type: 'image',
      options: {hotspot: true},
      description: 'Used in the "Why High Horse" section on every location page for this service, unless the page has its own override.',
    }),
    defineField({
      name: 'showcaseImage1',
      title: 'Explore Our Work – image 1',
      type: 'image',
      options: {hotspot: true},
      description: 'First project showcase image. Used as a fallback when a page\'s own showcase is missing an image.',
    }),
    defineField({
      name: 'showcaseImage2',
      title: 'Explore Our Work – image 2',
      type: 'image',
      options: {hotspot: true},
      description: 'Second project showcase image. Used as a fallback when a page\'s own showcase is missing an image.',
    }),
  ],
  preview: {
    select: {title: 'serviceName'},
    prepare({title}) {
      return {title: title || 'Untitled', subtitle: 'Service Image Defaults'}
    },
  },
})
