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
} from '@/previews/content'

import './b.css'

export function HomeB() {
  return (
    <div className="pvsp-b">
      <PreviewBanner direction="B · Industrial Photography" />
      <header className="site-header">
        <div className="wrap">
          <Link href="." className="logo" style="font-weight:750;letter-spacing:-0.03em;color:inherit;text-decoration:none;font-size:1.25rem">PVS</Link>
          <nav className="nav" aria-label="Primary">
            <a href="#ranges">Catalogue</a>
            <a href="#packages">Packages</a>
            <a href="#work">Past work</a>
            <Link href="/preview/b/worcester-c44">Worcester C44</Link>
          </nav>
          <a className="quote" href="/quote">
            Request a quote
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="brand">Process Valve Solutions · Newbury</p>
            <h1>{headline}</h1>
            <p>{intro}</p>
            <form className="search-inline" action="/search" method="get">
              <label className="pvsp-sr" htmlFor="preview-b-q">
                Search by manufacturer, series or model
              </label>
              <input id="preview-b-q" name="q" type="search" placeholder="Manufacturer, series or model" />
              <button type="submit">Search</button>
            </form>
            <div className="actions">
              <a className="btn" href="#ranges">
                Browse ranges
              </a>
              <Link className="btn ghost" href="/preview/b/worcester-c44">
                Worcester C44
              </Link>
            </div>
          </div>
        </div>
      </section>

      <nav className="strip" id="ranges" aria-label="Product ranges">
        {primaryCategories.map((category) => (
          <a key={category.slug} href={`/products/${category.slug}`}>
            <h3>{category.title}</h3>
            <p>{category.summary}</p>
          </a>
        ))}
      </nav>

      <section className="section" id="packages">
        <div className="wrap">
          <h2>Actuated packages & specialist services</h2>
          <p className="lead">
            Valves, actuators and controls assembled as complete packages, with workshop modifications when the duty needs them.
          </p>
          <div className="feature-grid">
            <div className="feature">
              <PhotoPlaceholder label={services[0].placeholder} />
              <div className="feature-copy">
                <h3>{services[0].title}</h3>
                <p>{services[0].summary}</p>
              </div>
            </div>
            <div className="stack">
              <a href={`/services/${services[0].slug}`}>
                <h3>{services[0].title}</h3>
                <p>{services[0].summary}</p>
              </a>
              <a href={`/services/${services[1].slug}`}>
                <h3>{services[1].title}</h3>
                <p>{services[1].summary}</p>
              </a>
              <div className="feature" style={{ minHeight: 180 }}>
                <PhotoPlaceholder label={services[1].placeholder} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work-band" id="work">
        <div className="copy">
          <h2>Past work</h2>
          <p className="lead">{caseStudy.summary}</p>
          <p>
            <a className="btn" href={`/case-studies/${caseStudy.slug}`}>
              {caseStudy.title}
            </a>
          </p>
          <p>
            <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <div className="media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="pvsp-ph" role="img" aria-label={caseStudy.placeholder} style={{ minHeight: 280, width: '100%' }}>
            <span>{caseStudy.placeholder}</span>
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
            <Link href="/preview/b/worcester-c44">Worcester C44 product preview</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
