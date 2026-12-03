import Link from 'next/link'
import React from 'react'

import { PreviewBanner } from '@/previews/PreviewBanner'
import { company, product } from '@/previews/content'

import './b.css'

export function ProductB() {
  return (
    <div className="pvsp-b">
      <PreviewBanner direction="B · Industrial Photography" />
      <header className="site-header">
        <div className="wrap">
          <Link href="/preview/b" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/pvs-logo.png" alt={company.legalName} />
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/preview/b">Home preview</Link>
            <a href={`/products/${product.categorySlug}`}>{product.categoryTitle}</a>
            <a href="#datasheet">Datasheet</a>
          </nav>
          <a className="quote" href={product.quoteHref}>
            Request a quote
          </a>
        </div>
      </header>

      <section className="product-hero">
        <div className="media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.imageAlt} />
        </div>
        <div className="copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/preview/b">Home</Link>
            <span>/</span>
            <a href={`/products/${product.categorySlug}`}>{product.categoryTitle}</a>
            <span>/</span>
            <span>{product.title}</span>
          </nav>
          <p className="ref">{product.manufacturer} · Ref {product.reference}</p>
          <h1>{product.title}</h1>
          <p>{product.summary}</p>
          <form className="search-inline" action="/search" method="get" style={{ marginBottom: '1rem' }}>
            <label className="pvsp-sr" htmlFor="preview-b-product-q">
              Search
            </label>
            <input id="preview-b-product-q" name="q" type="search" defaultValue="Worcester C44" />
            <button type="submit">Search</button>
          </form>
          <div className="actions">
            <a className="btn" href={product.quoteHref}>
              Request a quote
            </a>
            <a className="btn ghost" href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
              Open datasheet
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Technical details</h2>
          <dl className="specs">
            {[...product.specs, ...product.ballSpecs].map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="downloads" id="datasheet">
            <h2>Downloads</h2>
            <a href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
              {product.datasheetLabel}
            </a>
          </div>
          <h2>Related services</h2>
          <div className="stack" style={{ gridTemplateColumns: '1fr 1fr', display: 'grid' }}>
            {product.relatedServices.map((service) => (
              <a key={service.slug} href={`/services/${service.slug}`}>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
