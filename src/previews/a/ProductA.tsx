import Link from 'next/link'
import React from 'react'

import { PreviewBanner } from '@/previews/PreviewBanner'
import { company, product } from '@/previews/content'

import './a.css'

export function ProductA() {
  const keySpecs = product.specs.slice(0, 5)

  return (
    <div className="pvsp-a">
      <PreviewBanner direction="A · Engineering Catalogue" />
      <div className="top">
        <div className="wrap">
          <span>{company.legalName}</span>
          <span>
            <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            {' · '}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link href="/preview/a" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/pvs-logo.png" alt={company.legalName} />
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/preview/a#ranges">Products</Link>
            <Link href="/preview/a#services">Services</Link>
            <Link href="/preview/a">Home preview</Link>
          </nav>
          <a className="header-cta" href={product.quoteHref}>
            Request a quote
          </a>
        </div>
      </header>

      <div className="search-band">
        <div className="wrap">
          <form action="/search" method="get">
            <label htmlFor="preview-a-product-q">Search by manufacturer, series or model</label>
            <div className="search-row">
              <input id="preview-a-product-q" name="q" type="search" defaultValue="Worcester C44" />
              <button type="submit">Search</button>
            </div>
          </form>
          <div>
            <label>Browse by category</label>
            <div className="cat-links">
              <a href="/products/ball-valves">Ball Valves</a>
              <a href="/products/butterfly-valves">Butterfly Valves</a>
              <a href="/products/actuators">Actuators</a>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <article className="product">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/preview/a">Home</Link>
            <span>/</span>
            <a href={`/products/${product.categorySlug}`}>{product.categoryTitle}</a>
            <span>/</span>
            <span>{product.title}</span>
          </nav>

          <div className="product-visual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.imageAlt} />
          </div>

          <div>
            <p className="kicker">{product.manufacturer}</p>
            <h1>{product.title}</h1>
            <p className="ref">Reference {product.reference}</p>
            <p>{product.summary}</p>
            <div className="side-actions">
              <a className="btn" href={product.quoteHref}>
                Request a quote
              </a>
              <a className="download" href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
                Download datasheet · PDF
              </a>
            </div>
            <h2>Key specifications</h2>
            <dl className="key-specs">
              {keySpecs.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="full">
            <h2>Overview</h2>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h2>Full specification</h2>
            <dl className="key-specs">
              {[...product.specs, ...product.ballSpecs].map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <h2>Downloads</h2>
            <p>
              <a className="download" href={product.datasheetHref} target="_blank" rel="noopener noreferrer">
                {product.datasheetLabel}
              </a>
            </p>
            <h2>Related services and work</h2>
            <div className="related">
              {product.relatedServices.map((service) => (
                <a key={service.slug} href={`/services/${service.slug}`}>
                  <strong>{service.title}</strong>
                  <p>{service.summary}</p>
                </a>
              ))}
              <a href={`/case-studies/${product.relatedCaseStudy.slug}`}>
                <strong>{product.relatedCaseStudy.title}</strong>
                <p>{product.relatedCaseStudy.summary}</p>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
