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

import './c.css'

export function HomeC() {
  return (
    <div className="pvsp-c">
      <PreviewBanner direction="C · Project Portfolio" />
      <header className="site-header">
        <div className="wrap">
          <Link href="/preview/c" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/pvs-logo.png" alt={company.legalName} />
          </Link>
          <nav className="nav" aria-label="Primary">
            <a href="#supply">What we supply</a>
            <a href="#project">Project example</a>
            <a href="#services">Services</a>
            <Link href="/preview/c/worcester-c44">Worcester C44</Link>
          </nav>
          <div className="header-tools">
            <form className="search" action="/search" method="get">
              <label className="pvsp-sr" htmlFor="preview-c-q">
                Search
              </label>
              <input id="preview-c-q" name="q" type="search" placeholder="Series or model" />
              <button type="submit">Search</button>
            </form>
            <a className="btn" href="/quote">
              Quote
            </a>
          </div>
        </div>
      </header>

      <section className="intro">
        <div className="wrap">
          <p className="brand">Process Valve Solutions</p>
          <h1>{headline}</h1>
          <p className="deck">{intro}</p>
          <div className="contact">
            <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span>{company.address}</span>
          </div>
        </div>
      </section>

      <section className="wide" id="project">
        <article className="project">
          <div className="media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={caseStudy.image} alt={caseStudy.imageAlt} />
          </div>
          <div className="copy">
            <p className="eyebrow">Project example</p>
            <h2>{caseStudy.title}</h2>
            <p>{caseStudy.summary}</p>
            <div className="actions">
              <a className="btn" href={`/case-studies/${caseStudy.slug}`}>
                Read the case study
              </a>
              <Link className="btn ghost" href="/preview/c/worcester-c44">
                Related product · Worcester C44
              </Link>
            </div>
          </div>
        </article>
      </section>

      <section className="section" id="supply">
        <div className="wrap">
          <h2>What PVS supplies</h2>
          <p>Industrial valves, actuated packages and controls for engineers, maintenance teams and buyers.</p>
          <div className="supply">
            {primaryCategories.slice(0, 3).map((category) => (
              <a key={category.slug} href={`/products/${category.slug}`}>
                <div className="media">
                  {'image' in category && category.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={category.image} alt={category.imageAlt} />
                  ) : (
                    <PhotoPlaceholder label={'placeholder' in category ? category.placeholder : category.title} />
                  )}
                </div>
                <div className="body">
                  <h3>{category.title}</h3>
                  <p>{category.summary}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="supply" style={{ marginTop: '1rem' }}>
            {primaryCategories.slice(3).map((category) => (
              <a key={category.slug} href={`/products/${category.slug}`}>
                <div className="media">
                  <PhotoPlaceholder label={'placeholder' in category ? category.placeholder : category.title} />
                </div>
                <div className="body">
                  <h3>{category.title}</h3>
                  <p>{category.summary}</p>
                </div>
              </a>
            ))}
            <a href="/products">
              <div className="media">
                <PhotoPlaceholder label="Photo placeholder: specialist lined and diaphragm valves" />
              </div>
              <div className="body">
                <h3>Specialist valves</h3>
                <p>Diaphragm, lined, relief and steam equipment for duties outside the main ranges.</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <h2>Services</h2>
          <div className="service-row">
            {services.map((service) => (
              <article key={service.slug}>
                <PhotoPlaceholder label={service.placeholder} />
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <a className="btn ghost" href={`/services/${service.slug}`}>
                  View service
                </a>
              </article>
            ))}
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
            <Link href="/preview/c/worcester-c44">Worcester C44 product preview</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
