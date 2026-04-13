import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'email', title: 'Email Address', type: 'string' }),
    defineField({ name: 'contact', title: 'Contact Number', type: 'string' }),
    defineField({ name: 'address', title: 'Physical Address', type: 'string' }),
    defineField({ 
      name: 'socialLinks', 
      title: 'Social Links', 
      type: 'array', 
      of: [{ type: 'url', title: 'URL' }] 
    }),
  ],
})