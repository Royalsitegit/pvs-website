import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'

import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle = ({ doc }) => {
  if (doc && 'meta' in doc && doc.meta && typeof doc.meta === 'object' && 'title' in doc.meta && doc.meta.title) {
    return String(doc.meta.title)
  }
  if (doc && 'title' in doc && doc.title) return `${doc.title} | Process Valve Solutions`
  return 'Process Valve Solutions'
}

const generateURL: GenerateURL = ({ doc }) => {
  const url = getServerSideURL()
  if (doc && 'previewPath' in doc && typeof doc.previewPath === 'string') return `${url}${doc.previewPath}`
  if (doc && 'slug' in doc && doc.slug === 'home') return url
  if (doc && 'slug' in doc && doc.slug) return `${url}/${doc.slug}`
  return url
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'product-families', 'product-categories', 'services', 'case-studies'],
    overrides: {
      labels: { singular: 'Redirect', plural: 'Redirects' },
      admin: {
        group: 'Site',
        description:
          'Permanent redirects for addresses that have moved. Use a path such as /old-page and a custom URL such as /products/ball-valves.',
      },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['categories'],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
  searchPlugin({
    collections: ['product-families', 'services', 'case-studies', 'pages', 'product-categories'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]
