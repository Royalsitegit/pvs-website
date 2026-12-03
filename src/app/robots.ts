import type { MetadataRoute } from 'next'

import { siteIsIndexable } from '@/lib/cms'
import { getServerSideURL } from '@/utilities/getURL'

export default function robots(): MetadataRoute.Robots {
  const base = getServerSideURL()
  if (!siteIsIndexable()) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/quote', '/preview'] },
    sitemap: `${base}/sitemap.xml`,
  }
}
