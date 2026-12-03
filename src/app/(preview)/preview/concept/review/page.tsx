import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

export const metadata: Metadata = {
  title: 'Visual concept · desktop and mobile review',
  robots: { index: false, follow: false },
}

export default function ConceptReviewPage() {
  return (
    <main
      style={{
        margin: 0,
        minHeight: '100vh',
        background: '#eaecf0',
        color: '#12171e',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          background: '#11151b',
          color: '#eee',
          padding: '0.5rem 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          font: '600 0.78rem/1.3 system-ui, sans-serif',
        }}
      >
        <span>Standalone concept review — preview controls stay outside the renders.</span>
        <nav>
          <Link href="/preview/concept" style={{ color: '#9ec0ff', marginRight: '0.85rem' }}>
            Open live preview
          </Link>
          <Link href="/preview" style={{ color: '#9ec0ff' }}>
            All previews
          </Link>
        </nav>
      </div>

      <div style={{ width: 'min(1500px, calc(100% - 2rem))', margin: '0 auto', padding: '1.5rem 0 3rem' }}>
        <h1 style={{ fontSize: '1.6rem', margin: '0 0 0.35rem', letterSpacing: '-0.02em' }}>
          PVS homepage — fresh visual concept
        </h1>
        <p style={{ margin: '0 0 1.35rem', color: '#55606e', maxWidth: '46rem' }}>
          Unified light architectural canvas, unframed valve assembly cutout overlapping a cobalt accent, compact
          opening revealing the catalogue above the desktop fold, featured range + indexed list, and an editorial
          project spread lower down.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(240px, 0.45fr)',
            gap: '1.25rem',
            alignItems: 'start',
          }}
        >
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Desktop · 1440px (first screen)
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/concept-desktop.png"
              alt="Desktop first screen render of the PVS visual concept"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Mobile · 390px (first screen)
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/concept-mobile.png"
              alt="Mobile first screen render of the PVS visual concept"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(240px, 0.45fr)',
            gap: '1.25rem',
            alignItems: 'start',
            marginTop: '2rem',
          }}
        >
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Desktop · full page
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/concept-desktop-full.png"
              alt="Full desktop render of the PVS visual concept"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
          <figure style={{ margin: 0 }}>
            <figcaption style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Mobile · full page
            </figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/preview-shots/concept-mobile-full.png"
              alt="Full mobile render of the PVS visual concept"
              style={{ width: '100%', border: '1px solid #cfd5dc', background: '#fff' }}
            />
          </figure>
        </div>
      </div>
    </main>
  )
}
