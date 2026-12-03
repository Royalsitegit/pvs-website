'use client'

import Link from 'next/link'
import React, { useEffect, useId, useState } from 'react'

const navItems = [
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

export function ConceptHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const searchId = useId()
  const menuId = useId()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    if (params.get('shot') === '1') document.body.classList.add('pvsp-shot')
    return () => document.body.classList.remove('pvsp-shot')
  }, [])

  return (
    <>
      <div className="pvsp-concept-chrome">
        <span>Standalone concept preview · Unwired · Neutrals &amp; cutouts only</span>
        <nav aria-label="Preview navigation">
          <Link href="/preview">All previews</Link>
          <Link href="/preview/concept/review">Side-by-side</Link>
          <Link href="/">Live site</Link>
        </nav>
      </div>

      <header className="c-header">
        <div className="c-wrap c-header-row">
          <Link href="/preview/concept" className="c-brand" aria-label="Process Valve Solutions">
            <span className="c-mark" aria-hidden="true" />
            <span className="c-wordmark">PVS</span>
            <span className="c-submark">Process Valve Solutions</span>
          </Link>

          <nav className="c-nav" aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="c-tools">
            <a className="c-tel" href="tel:+441635528942">
              +44 (0) 1635 528942
            </a>
            <button
              type="button"
              className="c-icon-btn"
              aria-expanded={searchOpen}
              aria-controls={searchId}
              onClick={() => {
                setSearchOpen((v) => !v)
                setMenuOpen(false)
              }}
            >
              <span className="c-sr">Search by manufacturer, series or model</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
                <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
            <Link className="c-quote" href="/quote">
              Request a quote
            </Link>
            <button
              type="button"
              className="c-icon-btn c-menu-btn"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => {
                setMenuOpen((v) => !v)
                setSearchOpen(false)
              }}
            >
              <span className="c-sr">Toggle menu</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="c-wrap">
          <div id={searchId} className={`c-search-drawer${searchOpen ? ' is-open' : ''}`}>
            <form action="/search" method="get" role="search">
              <label className="c-sr" htmlFor="concept-search-q">
                Search by manufacturer, series or model
              </label>
              <input
                id="concept-search-q"
                name="q"
                type="search"
                placeholder="Search manufacturer, series or model (e.g. Worcester C44, EBRO Z011-A)"
                autoComplete="off"
              />
              <button type="submit">Search</button>
            </form>
          </div>

          <nav id={menuId} className={`c-mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a href="tel:+441635528942">+44 (0) 1635 528942</a>
          </nav>
        </div>
      </header>
    </>
  )
}
