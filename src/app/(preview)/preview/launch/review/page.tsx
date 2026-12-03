import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
  title: 'Launch direction · side-by-side review',
  robots: { index: false, follow: false },
}

export default function LaunchReviewPage() {
  return (
    <main
      style={{
        margin: 0,
        minHeight: '100vh',
        background: '#ececec',
        color: '#1c2128',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          background: '#111',
          color: '#eee',
          padding: '0.55rem 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          font: '600 0.78rem/1.3 system-ui, sans-serif',
        }}
      >
        <span>Side-by-side review — preview controls stay outside the artboards.</span>
        <nav>
          <Link href="/preview/launch" style={{ color: '#9ec5ff', marginRight: '0.85rem' }}>
            Open live preview
          </Link>
          <Link href="/preview" style={{ color: '#9ec5ff' }}>
            All previews
          </Link>
        </nav>
      </div>

      <div style={{ width: 'min(1480px, calc(100% - 2rem))', margin: '0 auto', padding: '1.5rem 0 2.5rem' }}>
        <h1 style={{ fontSize: '1.6rem', margin: '0 0 0.4rem', letterSpacing: '-0.02em' }}>
          Product launch direction
        </h1>
        <p style={{ margin: '0 0 1.25rem', color: '#5c6570', maxWidth: '42rem' }}>
          First screen plus the two sections beneath it. Desktop 1440 × 900 and mobile 390 × 844. Screenshots were
          captured without the preview chrome.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(220px, 0.45fr)',
            gap: '1.25rem',
            alignItems: 'start',
          }}
        >
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Desktop · 1440px
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/launch-desktop.png"
              alt="Desktop render of the PVS product launch homepage"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Mobile · 390px
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/launch-mobile.png"
              alt="Mobile render of the PVS product launch homepage"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
        </div>
      </div>
    </main>
  )
}
