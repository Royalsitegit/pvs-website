import React from 'react'
import type { Metadata } from 'next'

import './preview.css'

export const metadata: Metadata = {
  title: {
    default: 'PVS design previews',
    template: '%s | PVS design preview',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
}

export default function PreviewRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="pvsp-root">{children}</body>
    </html>
  )
}
