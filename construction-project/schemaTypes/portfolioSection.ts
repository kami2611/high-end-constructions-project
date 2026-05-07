import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'portfolioSection',
  title: 'Portfolio — Additional Sections',
  type: 'document',
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', validation: Rule => Rule.required() }),
    defineField({ name: 'description', title: 'Description (optional)', type: 'text' }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first. These sections appear after the Bahria Enclave section.' }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'heading', subtitle: 'description' },
  },
})
