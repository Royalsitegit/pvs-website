import type { GlobalConfig } from 'payload'

export const Company: GlobalConfig = {
  slug: 'company',
  label: 'Company details',
  admin: { group: 'Site' },
  access: { read: () => true },
  fields: [
    { name: 'legalName', type: 'text', required: true, defaultValue: 'Process Valve Solutions Ltd' },
    { name: 'phone', type: 'text', required: true },
    { name: 'phoneHref', type: 'text', required: true, admin: { description: 'Example: +441635528942' } },
    { name: 'fax', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'addressLine1', type: 'text', required: true },
    { name: 'addressLine2', type: 'text' },
    { name: 'city', type: 'text', required: true },
    { name: 'county', type: 'text' },
    { name: 'postcode', type: 'text', required: true },
    { name: 'country', type: 'text', defaultValue: 'United Kingdom' },
  ],
}

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    group: 'Site',
    description:
      'Homepage wording. The page layout itself is src/app/(frontend)/page.tsx. Category cards come from published Product Categories.',
  },
  access: { read: () => true },
  fields: [
    { name: 'headline', type: 'text', required: true, defaultValue: 'Industrial Valves & Actuation' },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}
