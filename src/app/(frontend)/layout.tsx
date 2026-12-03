import type { Metadata } from 'next'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer, Header } from '@/components/site/Chrome'
import { Providers } from '@/providers'
import { siteIsIndexable } from '@/lib/cms'
import { getServerSideURL } from '@/utilities/getURL'
import { draftMode } from 'next/headers'

import './globals.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html lang="en-GB">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
      </head>
      <body className="pvs">
        <Providers>
          <AdminBar adminBarProps={{ preview: isEnabled }} />
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: { default: 'Process Valve Solutions', template: '%s | Process Valve Solutions' },
  description: 'Industrial valves, actuated valve packages and controls from Newbury, Berkshire.',
  robots: siteIsIndexable() ? { index: true, follow: true } : { index: false, follow: false },
}
