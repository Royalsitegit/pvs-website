import type { Metadata } from 'next'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { HomeConcept } from '@/previews/concept/HomeConcept'

export const metadata: Metadata = {
  title: 'Fresh visual concept',
  robots: { index: false, follow: false },
}

export default function ConceptPreviewPage() {
  return (
    <div
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      style={{
        ['--font-concept-sans' as string]: GeistSans.style.fontFamily,
        ['--font-concept-mono' as string]: GeistMono.style.fontFamily,
      }}
    >
      <HomeConcept />
    </div>
  )
}
