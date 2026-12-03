import type { Metadata } from 'next'

import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getServerSideURL } from '@/utilities/getURL'
import { siteIsIndexable } from '@/lib/cms'

export function pageMeta(args: {
  title: string
  description?: string | null
  path: string
  indexable?: boolean | null
}): Metadata {
  const title = args.title
  const description = args.description || undefined
  const canonical = new URL(args.path, getServerSideURL()).toString()
  const allow = siteIsIndexable() && args.indexable !== false
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: allow ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: mergeOpenGraph({
      title,
      description: description || '',
      url: canonical,
    }),
  }
}
