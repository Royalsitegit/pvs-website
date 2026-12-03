import type { NextConfig } from 'next'

import { legacyRedirects } from './src/redirects/legacy'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  return [
    internetExplorerRedirect,
    ...legacyRedirects.map((item) => ({
      source: item.source,
      destination: item.destination,
      permanent: true,
    })),
  ]
}
