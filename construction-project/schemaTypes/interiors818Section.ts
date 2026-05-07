import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'interiors818Section',
  title: 'Interiors 818 — Sections',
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
    defineField({ name: 'order', title: 'Display Order', type: 'number', description: 'Lower numbers appear first' }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'heading', subtitle: 'description' },
  },
})
