import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'onGoingProjects',
  title: 'On-Going Projects',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Project Name', type: 'string' }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
  ],
})