'use client'

import Link from 'next/link'
import React, { useEffect, useId, useState } from 'react'

const nav = [
  { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

export function LaunchChrome() {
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
      <div className="pvsp-launch-chrome">
        <span>Design preview — reset visual direction. Not the live site.</span>
        <nav aria-label="Preview navigation">
          <Link href="/preview">All previews</Link>
          <Link href="/preview/launch/review">Side-by-side review</Link>
          <Link href="/">Live site</Link>
        </nav>
      </div>

      <header className="site-header">
        <div className="wrap header-row">
          <Link href="/preview/launch" className="wordmark" aria-label="Process Valve Solutions">
            PVS
            <span>Process Valve Solutions</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="icon-btn"
              aria-expanded={searchOpen}
              aria-controls={searchId}
              onClick={() => {
                setSearchOpen((open) => !open)
                setMenuOpen(false)
              }}
            >
              <span className="sr">Search by manufacturer, series or model</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <Link className="quote-btn" href="/quote">
              Request a quote
            </Link>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => {
                setMenuOpen((open) => !open)
                setSearchOpen(false)
              }}
            >
              <span className="sr">Open menu</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="wrap">
          <div id={searchId} className={`search-panel${searchOpen ? ' is-open' : ''}`}>
            <form action="/search" method="get" role="search">
              <label className="sr" htmlFor="launch-q">
                Search by manufacturer, series or model
              </label>
              <input
                id="launch-q"
                name="q"
                type="search"
                placeholder="Manufacturer, series or model"
                autoComplete="off"
              />
              <button type="submit">Search</button>
            </form>
          </div>
          <nav id={menuId} className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
