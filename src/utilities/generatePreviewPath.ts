import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import { PayloadRequest, CollectionSlug } from 'payload'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  posts: '/posts',
  pages: '',
  services: '/services',
  'case-studies': '/case-studies',
  'product-categories': '/products',
  'product-families': '/products',
}

type Props = {
  collection?: keyof typeof collectionPrefixMap
  slug?: string | null
  path?: string | null
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, slug, path }: Props) => {
  const resolved =
    path ||
    (collection && slug != null ? `${collectionPrefixMap[collection] || ''}/${encodeURIComponent(slug)}` : null)

  if (!resolved) return null

  const encodedParams = new URLSearchParams({
    path: resolved.startsWith('/') ? resolved : `/${resolved}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
