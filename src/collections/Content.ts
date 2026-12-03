import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { editorialBlocks } from '@/blocks/editorial/config'
import { seoTab } from '@/fields/seo'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { revalidateDelete, revalidatePublished, setSimplePreviewPath } from '@/hooks/revalidatePublished'

const sectioned = (
  slug: 'services' | 'case-studies',
  labels: { singular: string; plural: string },
  prefix: string,
  extraFields: CollectionConfig['fields'],
): CollectionConfig => ({
  slug,
  labels,
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description: `Add and reorder sections in the Content tab. The shared section renderer is src/blocks/editorial/Component.tsx. The page shell is src/app/(frontend)/${prefix.slice(1)}/[slug]/page.tsx.`,
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({ path: `${prefix}/${data?.slug || ''}`, req }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({ path: `${prefix}/${typeof data?.slug === 'string' ? data.slug : ''}`, req }),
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
    { name: 'summary', type: 'textarea' },
    ...extraFields,
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: editorialBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
        seoTab,
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    slugField(),
  ],
  hooks: {
    beforeChange: [populatePublishedAt, setSimplePreviewPath(prefix)],
    afterChange: [revalidatePublished(({ doc }) => [`${prefix}/${doc.slug}`, prefix])],
    afterDelete: [revalidateDelete([prefix])],
  },
  versions: {
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
    maxPerDoc: 50,
  },
})

export const Services: CollectionConfig = sectioned('services', { singular: 'Service', plural: 'Services' }, '/services', [
  {
    name: 'relatedProducts',
    type: 'relationship',
    relationTo: 'product-families',
    hasMany: true,
  },
])

export const CaseStudies: CollectionConfig = sectioned(
  'case-studies',
  { singular: 'Case Study', plural: 'Case Studies' },
  '/case-studies',
  [
    {
      name: 'relatedProducts',
      type: 'relationship',
      relationTo: 'product-families',
      hasMany: true,
      admin: { description: 'Products shown in this example of work.' },
    },
    {
      name: 'relatedServices',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
    },
  ],
)
