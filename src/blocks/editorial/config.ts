import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

const richText = (name = 'richText') => ({
  name,
  type: 'richText' as const,
  editor: lexicalEditor({
    features: ({ rootFeatures }) => [
      ...rootFeatures,
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
    ],
  }),
})

export const TextImage: Block = {
  slug: 'textImage',
  labels: { singular: 'Text and image', plural: 'Text and image' },
  fields: [
    richText(),
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imagePosition',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Image on the right', value: 'right' },
        { label: 'Image on the left', value: 'left' },
        { label: 'Image above', value: 'above' },
      ],
    },
  ],
}

export const Gallery: Block = {
  slug: 'gallery',
  labels: { singular: 'Photo gallery', plural: 'Photo galleries' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
    },
  ],
}

export const TechnicalTable: Block = {
  slug: 'technicalTable',
  labels: { singular: 'Technical table', plural: 'Technical tables' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      labels: { singular: 'Row', plural: 'Rows' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'textarea', required: true },
      ],
    },
  ],
}

export const Downloads: Block = {
  slug: 'downloads',
  labels: { singular: 'Downloads', plural: 'Downloads' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Downloads' },
    {
      name: 'files',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'file', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}

export const RelatedProducts: Block = {
  slug: 'relatedProducts',
  labels: { singular: 'Related products', plural: 'Related products' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Related products' },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'product-families',
      hasMany: true,
      required: true,
    },
  ],
}

export const QuoteButton: Block = {
  slug: 'quoteButton',
  labels: { singular: 'Quote button', plural: 'Quote buttons' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Request a quote' },
    { name: 'text', type: 'textarea' },
    { name: 'label', type: 'text', defaultValue: 'Request a quote' },
    {
      name: 'product',
      type: 'relationship',
      relationTo: 'product-families',
      admin: {
        description: 'Optional. The product name and reference are added to the enquiry form.',
      },
    },
  ],
}

export const editorialBlocks = [
  TextImage,
  Gallery,
  TechnicalTable,
  Downloads,
  RelatedProducts,
  QuoteButton,
]
