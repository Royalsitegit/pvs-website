import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { seoTab } from '@/fields/seo'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { revalidateDelete, revalidatePublished } from '@/hooks/revalidatePublished'

const familyTypes = [
  { label: 'Ball valve', value: 'ball' },
  { label: 'Butterfly valve', value: 'butterfly' },
  { label: 'Gate, globe or check', value: 'gateGlobeCheck' },
  { label: 'Actuator', value: 'actuator' },
  { label: 'Controls', value: 'controls' },
  { label: 'Diaphragm valve', value: 'diaphragm' },
  { label: 'Lined valve', value: 'lined' },
  { label: 'Relief or reducing valve', value: 'relief' },
  { label: 'Steam equipment', value: 'steam' },
  { label: 'General', value: 'general' },
]

const whenType =
  (...types: string[]) =>
  (data: { familyType?: string | null }) =>
    types.includes(data?.familyType || '')

const setPreviewPath: CollectionBeforeChangeHook = async ({ data, req }) => {
  const slug = typeof data?.slug === 'string' ? data.slug : ''
  const category = data?.category
  const categoryId = typeof category === 'object' && category ? category.id : category
  if (!slug || !categoryId) return data

  const categoryDoc = await req.payload.findByID({
    collection: 'product-categories',
    id: categoryId,
    depth: 0,
    draft: true,
    overrideAccess: true,
  })

  return {
    ...data,
    previewPath: `/products/${categoryDoc.slug}/${slug}`,
  }
}

export const ProductFamilies: CollectionConfig = {
  slug: 'product-families',
  labels: { singular: 'Product Family', plural: 'Product Families' },
  admin: {
    useAsTitle: 'title',
    group: 'Catalogue',
    defaultColumns: ['title', 'reference', 'manufacturer', 'category', '_status', 'updatedAt'],
    description:
      'One page per product family. Empty specification fields are hidden on the public page. The shared layout is src/components/catalogue/ProductFamilyView.tsx — edit that file to change the design of every product page.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          path: (data?.previewPath as string) || '/',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        path: (data?.previewPath as string) || '/',
        req,
      }),
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    reference: true,
    previewPath: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Series or model' },
    {
      name: 'reference',
      type: 'text',
      label: 'Product reference',
      admin: {
        description: 'Passed into the quote form. Example: C44.',
      },
    },
    {
      name: 'manufacturer',
      type: 'relationship',
      relationTo: 'manufacturers',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'product-categories',
      required: true,
    },
    {
      name: 'familyType',
      type: 'select',
      required: true,
      defaultValue: 'general',
      options: familyTypes,
      admin: {
        description:
          'Chooses the extra specification fields. A butterfly valve does not show ball-valve material fields.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'Short description shown under the title and in search results.' },
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Product description',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Photographs and documents',
          fields: [
            {
              name: 'photos',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
            },
            {
              name: 'documents',
              type: 'array',
              labels: { singular: 'Document', plural: 'Documents' },
              fields: [
                { name: 'label', type: 'text', required: true },
                {
                  name: 'kind',
                  type: 'select',
                  defaultValue: 'datasheet',
                  options: [
                    { label: 'Datasheet', value: 'datasheet' },
                    { label: 'Drawing', value: 'drawing' },
                    { label: 'Other', value: 'other' },
                  ],
                },
                { name: 'file', type: 'upload', relationTo: 'media', required: true },
              ],
            },
          ],
        },
        {
          label: 'Specification',
          fields: [
            {
              type: 'group',
              name: 'specs',
              label: 'Common specification',
              admin: { description: 'Leave a field blank to hide it on the product page.' },
              fields: [
                { name: 'sizes', type: 'textarea', label: 'Sizes' },
                { name: 'pressureRatings', type: 'textarea', label: 'Pressure ratings' },
                { name: 'temperatureRange', type: 'textarea', label: 'Temperature range' },
                { name: 'materials', type: 'textarea', label: 'Materials' },
                { name: 'endConnections', type: 'textarea', label: 'End connections' },
                { name: 'bore', type: 'textarea', label: 'Bore' },
                { name: 'operation', type: 'textarea', label: 'Operation' },
                { name: 'approvals', type: 'textarea', label: 'Approvals and standards' },
                { name: 'actuationOptions', type: 'textarea', label: 'Actuation options' },
              ],
            },
            {
              type: 'group',
              name: 'ball',
              label: 'Ball valve fields',
              admin: { condition: whenType('ball') },
              fields: [
                { name: 'bodyMaterials', type: 'textarea', label: 'Body and connector materials' },
                { name: 'ballMaterials', type: 'textarea', label: 'Ball materials' },
                { name: 'seatMaterials', type: 'textarea', label: 'Seat materials' },
                { name: 'stemMaterials', type: 'textarea', label: 'Stem materials' },
                { name: 'ports', type: 'text', label: 'Ports / flow path' },
                { name: 'fireSafe', type: 'textarea', label: 'Fire-safe options' },
              ],
            },
            {
              type: 'group',
              name: 'butterfly',
              label: 'Butterfly valve fields',
              admin: { condition: whenType('butterfly') },
              fields: [
                { name: 'design', type: 'textarea', label: 'Design' },
                { name: 'bodyStyle', type: 'textarea', label: 'Body style' },
                { name: 'bodyMaterials', type: 'textarea', label: 'Body materials' },
                { name: 'discMaterials', type: 'textarea', label: 'Disc materials' },
                { name: 'linerMaterials', type: 'textarea', label: 'Seat or liner materials' },
              ],
            },
            {
              type: 'group',
              name: 'gateGlobeCheck',
              label: 'Gate, globe and check fields',
              admin: { condition: whenType('gateGlobeCheck') },
              fields: [
                { name: 'valveType', type: 'textarea', label: 'Valve type' },
                { name: 'trim', type: 'textarea', label: 'Trim' },
                { name: 'standard', type: 'textarea', label: 'Design standard' },
              ],
            },
            {
              type: 'group',
              name: 'actuator',
              label: 'Actuator fields',
              admin: { condition: whenType('actuator') },
              fields: [
                { name: 'power', type: 'textarea', label: 'Power' },
                { name: 'action', type: 'textarea', label: 'Action' },
                { name: 'angle', type: 'textarea', label: 'Travel' },
                { name: 'mounting', type: 'textarea', label: 'Mounting' },
              ],
            },
            {
              type: 'group',
              name: 'controls',
              label: 'Controls fields',
              admin: { condition: whenType('controls') },
              fields: [
                { name: 'deviceType', type: 'textarea', label: 'Device type' },
                { name: 'signals', type: 'textarea', label: 'Signals and interfaces' },
              ],
            },
            {
              type: 'group',
              name: 'lined',
              label: 'Lined valve fields',
              admin: { condition: whenType('lined') },
              fields: [
                { name: 'lining', type: 'textarea', label: 'Lining' },
                { name: 'valveTypes', type: 'textarea', label: 'Valve types' },
              ],
            },
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      admin: {
        position: 'sidebar',
        description: 'Not shown on the website. Use this for claims that still need checking.',
      },
    },
    {
      name: 'previewPath',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar', description: 'Public URL, set on save.' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    slugField(),
  ],
  hooks: {
    beforeChange: [populatePublishedAt, setPreviewPath],
    afterChange: [
      revalidatePublished(({ doc }) => {
        const paths = ['/products', '/search']
        if (typeof doc.previewPath === 'string') paths.push(doc.previewPath)
        return paths
      }),
    ],
    afterDelete: [revalidateDelete(['/products', '/search'])],
  },
  versions: {
    drafts: { autosave: { interval: 800 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
