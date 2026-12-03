import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { seoTab } from '@/fields/seo'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { revalidateDelete, revalidatePublished } from '@/hooks/revalidatePublished'

export const Manufacturers: CollectionConfig = {
  slug: 'manufacturers',
  labels: { singular: 'Manufacturer', plural: 'Manufacturers' },
  admin: {
    useAsTitle: 'name',
    group: 'Catalogue',
    defaultColumns: ['name', 'slug', 'updatedAt'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: () => true,
    update: authenticated,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'summary', type: 'textarea' },
    { name: 'website', type: 'text' },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    slugField({ fieldToUse: 'name' }),
  ],
}

export const ProductCategories: CollectionConfig = {
  slug: 'product-categories',
  labels: { singular: 'Product Category', plural: 'Product Categories' },
  admin: {
    useAsTitle: 'title',
    group: 'Catalogue',
    defaultColumns: ['title', 'slug', 'placement', '_status', 'updatedAt'],
    description:
      'Category landing pages. The public layout is src/components/catalogue/CategoryView.tsx.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          path: `/products/${data?.slug || ''}`,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        path: `/products/${data?.slug || ''}`,
        req,
      }),
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: { title: true, slug: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'Short text used on the homepage and at the top of the category page.' },
    },
    {
      name: 'body',
      type: 'textarea',
      admin: { description: 'Longer introduction for the category landing page.' },
    },
    {
      name: 'placement',
      type: 'select',
      required: true,
      defaultValue: 'primary',
      options: [
        { label: 'Primary range (homepage)', value: 'primary' },
        { label: 'Specialist range', value: 'specialist' },
      ],
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 10,
      admin: { description: 'Lower numbers appear first.' },
    },
    {
      name: 'relatedServices',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
    },
    {
      name: 'relatedCaseStudies',
      type: 'relationship',
      relationTo: 'case-studies',
      hasMany: true,
    },
    { type: 'tabs', tabs: [seoTab] },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    slugField(),
  ],
  hooks: {
    beforeChange: [populatePublishedAt],
    afterChange: [
      revalidatePublished(({ doc }) => [`/products/${doc.slug}`, '/products', '/']),
    ],
    afterDelete: [revalidateDelete(['/products', '/'])],
  },
  versions: {
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
