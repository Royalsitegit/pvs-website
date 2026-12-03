import type { MetadataRoute } from 'next'

import { payload, siteIsIndexable } from '@/lib/cms'
import { getServerSideURL } from '@/utilities/getURL'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteIsIndexable()) return []
  const cms = await payload()
  const base = getServerSideURL()
  const entries: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/products`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/services`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/case-studies`, changeFrequency: 'monthly', priority: 0.6 },
  ]

  const categories = await cms.find({
    collection: 'product-categories',
    where: { 'meta.indexable': { not_equals: false } },
    limit: 200,
    depth: 0,
    pagination: false,
  })
  for (const doc of categories.docs) {
    entries.push({ url: `${base}/products/${doc.slug}`, changeFrequency: 'weekly', priority: 0.7 })
  }

  const families = await cms.find({
    collection: 'product-families',
    where: { 'meta.indexable': { not_equals: false } },
    limit: 500,
    depth: 0,
    pagination: false,
  })
  for (const doc of families.docs) {
    if (doc.previewPath) entries.push({ url: `${base}${doc.previewPath}`, changeFrequency: 'weekly', priority: 0.6 })
  }

  for (const collection of ['services', 'case-studies', 'pages'] as const) {
    const docs = await cms.find({
      collection,
      where: { and: [{ 'meta.indexable': { not_equals: false } }, { slug: { not_equals: 'home' } }] },
      limit: 200,
      depth: 0,
      pagination: false,
    })
    for (const doc of docs.docs) {
      const prefix = collection === 'pages' ? '' : `/${collection}`
      entries.push({ url: `${base}${prefix}/${doc.slug}`, changeFrequency: 'monthly', priority: 0.5 })
    }
  }

  return entries
}
