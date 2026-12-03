import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'subject',
    group: 'Enquiries',
    defaultColumns: ['subject', 'email', 'productReference', 'status', 'createdAt'],
    description: 'Quote requests submitted from the website. Visitors cannot edit this list.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  fields: [
    { name: 'subject', type: 'text', required: true },
    { name: 'productName', type: 'text' },
    { name: 'productReference', type: 'text' },
    { name: 'name', type: 'text', required: true },
    { name: 'company', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'requirements', type: 'textarea', required: true },
    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Drawing or nameplate photograph supplied with the enquiry.' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'inProgress' },
        { label: 'Closed', value: 'closed' },
      ],
    },
  ],
}
