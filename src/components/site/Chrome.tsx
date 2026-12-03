import Link from 'next/link'
import React from 'react'

import type { Company, Footer, Header } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'

function hrefFor(link: NonNullable<Header['navItems']>[number]['link']) {
  if (link.type === 'custom') return link.url || '/'
  const value = link.reference?.value
  if (value && typeof value === 'object' && 'slug' in value && value.slug) {
    return value.slug === 'home' ? '/' : `/${value.slug}`
  }
  return '/'
}

export async function Header() {
  const [header, company] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('company', 0)(),
  ])

  return (
    <header className="pvs-header">
      <div className="pvs-topbar">
        <div className="pvs-wrap pvs-topbar-inner">
          <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </div>
      <div className="pvs-wrap pvs-header-main">
        <Link href="/" className="pvs-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/pvs-logo.png" alt={company.legalName} />
        </Link>
        <nav className="pvs-nav" aria-label="Primary">
          {(header.navItems || []).map((item) => (
            <Link key={item.id || item.link.label} href={hrefFor(item.link)}>
              {item.link.label}
            </Link>
          ))}
        </nav>
        <form className="pvs-search" action="/search" method="get">
          <label className="pvs-sr" htmlFor="q">
            Search by manufacturer, series or model
          </label>
          <input id="q" name="q" type="search" placeholder="Manufacturer, series or model" />
          <button type="submit">Search</button>
        </form>
        <Link className="pvs-button" href="/quote">
          Request a quote
        </Link>
      </div>
    </header>
  )
}

export async function Footer() {
  const [footer, company] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getCachedGlobal('company', 0)(),
  ])
  const footerNav = footer as Footer

  return (
    <footer className="pvs-footer">
      <div className="pvs-wrap pvs-footer-grid">
        <div>
          <strong>{company.legalName}</strong>
          <p>
            {company.addressLine1}
            {company.addressLine2 ? `, ${company.addressLine2}` : ''}
            <br />
            {company.city}
            {company.county ? `, ${company.county}` : ''} {company.postcode}
            <br />
            {company.country}
          </p>
        </div>
        <div>
          <strong>Talk to us</strong>
          <p>
            <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <br />
            {company.fax ? (
              <>
                Fax {company.fax}
                <br />
              </>
            ) : null}
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <nav aria-label="Footer">
          {(footerNav.navItems || []).map((item) => (
            <Link key={item.id || item.link.label} href={hrefFor(item.link)}>
              {item.link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="pvs-wrap pvs-footer-base">
        <span>© {new Date().getFullYear()} {company.legalName}</span>
        <span>Industrial valves and actuation, Newbury</span>
      </div>
    </footer>
  )
}

export type { Company }
