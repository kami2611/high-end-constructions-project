import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'prestigiousClients',
  title: 'Prestigious Clients',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Client Name', type: 'string' }),
    defineField({ name: 'image', title: 'Client Logo/Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
  ],
})