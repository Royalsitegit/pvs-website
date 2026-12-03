import Link from 'next/link'
import React from 'react'

import { PhotoPlaceholder } from '@/previews/Placeholder'
import { PreviewBanner } from '@/previews/PreviewBanner'
import {
  caseStudy,
  company,
  headline,
  intro,
  primaryCategories,
  services,
  specialistCategories,
} from '@/previews/content'

import './a.css'

export function HomeA() {
  return (
    <div className="pvsp-a">
      <PreviewBanner direction="A · Engineering Catalogue" />
      <div className="top">
        <div className="wrap">
          <span>{company.legalName}, Newbury</span>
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
            <Link href="/preview/a#work">Case studies</Link>
            <Link href="/preview/a/worcester-c44">Worcester C44</Link>
          </nav>
          <Link className="header-cta" href="/quote">
            Request a quote
          </Link>
        </div>
      </header>

      <div className="search-band">
        <div className="wrap">
          <form action="/search" method="get">
            <label htmlFor="preview-a-q">Search by manufacturer, series or model</label>
            <div className="search-row">
              <input id="preview-a-q" name="q" type="search" placeholder="e.g. Worcester C44, EBRO Z011-A" />
              <button type="submit">Search</button>
            </div>
          </form>
          <div>
            <label>Browse by category</label>
            <div className="cat-links">
              {primaryCategories.map((category) => (
                <a key={category.slug} href={`#${category.slug}`}>
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="hero">
        <div className="hero-copy">
          <p className="brand">Process Valve Solutions</p>
          <h1>{headline}</h1>
          <p>{intro}</p>
          <div className="actions">
            <Link className="btn" href="#ranges">
              Browse the catalogue
            </Link>
            <Link className="btn ghost" href="/preview/a/worcester-c44">
              View Worcester C44
            </Link>
          </div>
        </div>
        <div className="hero-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/worcester.png" alt="Worcester ball valve from the PVS catalogue" />
        </div>
      </section>

      <section className="section" id="ranges">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Product ranges</h2>
              <p>Find a valve family by type, then open the series page for sizes, materials and datasheets.</p>
            </div>
          </div>
          <div className="range-grid">
            {primaryCategories.map((category) => (
              <a className="range" id={category.slug} key={category.slug} href={`/products/${category.slug}`}>
                <div className="range-media">
                  {'image' in category && category.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={category.image} alt={category.imageAlt} />
                  ) : (
                    <PhotoPlaceholder label={'placeholder' in category ? category.placeholder : category.title} />
                  )}
                </div>
                <div className="range-body">
                  <h3>{category.title}</h3>
                  <p>{category.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--wash)' }}>
        <div className="wrap">
          <h2>Specialist valves</h2>
          <div className="specialist">
            {specialistCategories.map((category) => (
              <a key={category.slug} href={`/products/${category.slug}`}>
                <h3>{category.title}</h3>
                <p>{category.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap split">
          <div className="panel">
            <h2>Services</h2>
            <p>Actuated packages and workshop modifications sit alongside the catalogue.</p>
            {services.map((service) => (
              <p key={service.slug}>
                <a href={`/services/${service.slug}`}>{service.title}</a>
              </p>
            ))}
          </div>
          <div className="panel" id="work">
            <h2>Example of our work</h2>
            <p>
              <a href={`/case-studies/${caseStudy.slug}`}>{caseStudy.title}</a>
            </p>
            <p>{caseStudy.summary}</p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div>
            <strong>{company.legalName}</strong>
            <p>{company.address}</p>
          </div>
          <div>
            <strong>Talk to us</strong>
            <p>
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
              <br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
          <div>
            <strong>Catalogue</strong>
            <p>
              <Link href="/preview/a/worcester-c44">Worcester C44 preview</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
