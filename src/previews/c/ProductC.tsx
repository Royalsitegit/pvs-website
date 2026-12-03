import Link from 'next/link'
import React from 'react'

import { PreviewBanner } from '@/previews/PreviewBanner'
import { company, product } from '@/previews/content'

import './c.css'

export function ProductC() {
  return (
    <div className="pvsp-c">
      <PreviewBanner direction="C · Project Portfolio" />
      <header className="site-header">
        <div className="wrap">
          <Link href="." className="logo" style="font-weight:750;letter-spacing:-0.03em;color:inherit;text-decoration:none;font-size:1.25rem">PVS</Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/preview/c">Home preview</Link>
            <a href="#overview">Overview</a>
            <a href="#technical">Technical details</a>
            <a href="#related">Related work</a>
          </nav>
          <div className="header-tools">
            <form className="search" action="/search" method="get">
              <label className="pvsp-sr" htmlFor="preview-c-product-q">
                Search
              </label>
              <input id="preview-c-product-q" name="q" type="search" defaultValue="Worcester C44" />
              <button type="submit">Search</button>
            </form>
            <a className="btn" href={product.quoteHref}>
              Quote
            </a>
          </div>
        </div>
      </header>

      <div className="wrap product">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/preview/c">Home</Link>
          <span>/</span>
          <a href={`/products/${product.categorySlug}`}>{product.categoryTitle}</a>
          <span>/</span>
          <span>{product.title}</span>
        </nav>

        <section className="overview" id="overview">
          <div className="media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="pvsp-ph" role="img" aria-label={product.placeholder}>
              <span>{product.placeholder}</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">{product.manufacturer} · Reference {product.reference}</p>
            <h1>{product.title}</h1>
            <p className="deck" style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
              {product.summary}
            </p>
            <div className="actions">
              <a className="btn" href={product.quoteHref}>
                Request a quote
              </a>
              <a className="btn ghost" href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
                Download datasheet
              </a>
            </div>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="panel" id="technical">
          <h2>Technical details</h2>
          <dl className="specs">
            {[...product.specs, ...product.ballSpecs].map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p style={{ marginTop: '1rem' }}>
            <a className="btn ghost" href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
              {product.datasheetLabel}
            </a>
          </p>
        </section>

        <section className="panel" id="related">
          <h2>Related services and case studies</h2>
          <div className="links">
            {product.relatedServices.map((service) => (
              <a key={service.slug} href={`/services/${service.slug}`}>
                {service.title} — {service.summary}
              </a>
            ))}
            <a href={`/case-studies/${product.relatedCaseStudy.slug}`}>
              {product.relatedCaseStudy.title} — {product.relatedCaseStudy.summary}
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
