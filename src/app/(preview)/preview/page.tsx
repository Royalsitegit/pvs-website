import Link from 'next/link'
import type { Metadata } from 'next'
import React from 'react'

import { directions } from '@/previews/content'
import { PreviewBanner } from '@/previews/PreviewBanner'

export const metadata: Metadata = {
  title: 'Design preview comparison',
  robots: { index: false, follow: false },
}

export default function PreviewComparePage() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, sans-serif',
        background: '#f4f5f7',
        minHeight: '100vh',
        color: '#172033',
      }}
    >
      <PreviewBanner direction="Comparison" />
      <div style={{ width: 'min(920px, calc(100% - 2rem))', margin: '0 auto', padding: '2.5rem 0 3rem' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, color: '#1d4e89', fontSize: 12 }}>
          Process Valve Solutions
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1, margin: '0 0 0.75rem' }}>
          Design preview comparison
        </h1>
        <p style={{ color: '#526072', maxWidth: '40rem', fontSize: '1.05rem' }}>
          Current focus: one product-launch homepage direction for approval. Earlier A/B/C catalogue previews remain
          available below. Styles are scoped and noindexed. The live site, admin and quote workflow are unchanged.
        </p>
        <article
          style={{
            background: 'white',
            border: '2px solid #1d4e89',
            padding: '1.25rem 1.35rem',
            marginTop: '1.5rem',
          }}
        >
          <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.35rem' }}>Product launch direction</h2>
          <p style={{ margin: '0 0 1rem', color: '#526072' }}>
            Off-white studio launch page with the valve and actuator assembly, product ranges and one project slot.
          </p>
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', margin: 0 }}>
            <Link
              href="/preview/launch"
              style={{
                background: '#1d4e89',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 700,
                padding: '0.65rem 0.9rem',
              }}
            >
              Homepage preview
            </Link>
            <Link
              href="/preview/launch/review"
              style={{
                border: '1px solid #d5dde6',
                color: '#172033',
                textDecoration: 'none',
                fontWeight: 700,
                padding: '0.65rem 0.9rem',
              }}
            >
              Side-by-side review
            </Link>
          </p>
        </article>
        <h2 style={{ margin: '2rem 0 0.75rem', fontSize: '1.1rem' }}>Earlier A / B / C directions</h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {directions.map((direction) => (
            <article
              key={direction.id}
              style={{
                background: 'white',
                border: '1px solid #d5dde6',
                padding: '1.25rem 1.35rem',
              }}
            >
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.35rem' }}>
                {direction.id.toUpperCase()}. {direction.name}
              </h2>
              <p style={{ margin: '0 0 1rem', color: '#526072' }}>{direction.summary}</p>
              <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', margin: 0 }}>
                <Link
                  href={direction.home}
                  style={{
                    background: '#1d4e89',
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '0.65rem 0.9rem',
                  }}
                >
                  Homepage
                </Link>
                <Link
                  href={direction.product}
                  style={{
                    border: '1px solid #d5dde6',
                    color: '#172033',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '0.65rem 0.9rem',
                  }}
                >
                  Worcester C44
                </Link>
              </p>
            </article>
          ))}
        </div>
        <p style={{ marginTop: '2rem', color: '#526072' }}>
          Branch: <code>design-previews</code>. Choose a direction before applying it to the main site.
        </p>
        <p>
          <Link href="/" style={{ color: '#1d4e89', fontWeight: 700 }}>
            Return to the live local site
          </Link>
        </p>
      </div>
    </main>
  )
}
