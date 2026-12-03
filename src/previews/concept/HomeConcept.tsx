import Link from 'next/link'
import React from 'react'

import { ConceptHeader } from '@/previews/concept/ConceptHeader'
import { AssemblyCutout, BallValveCutout } from '@/previews/concept/CutoutVisuals'

import './concept.css'

const secondaryRanges = [
  {
    index: '02',
    title: 'Butterfly Valves',
    summary: 'Concentric rubber-seated, double-offset and triple-offset wafer, lugged and flanged builds.',
    href: '/products/butterfly-valves',
  },
  {
    index: '03',
    title: 'Gate, Globe & Check Valves',
    summary: 'API designs in carbon steel, stainless steel and alloy steels with screwed, weld or flanged ends.',
    href: '/products/gate-globe-and-check',
  },
  {
    index: '04',
    title: 'Actuators',
    summary: 'Pneumatic, hydraulic and electric quarter-turn and multi-turn actuators with mounting kits.',
    href: '/products/actuators',
  },
  {
    index: '05',
    title: 'Controls',
    summary: 'Switchboxes, solenoid valves, air filter regulators and positioners for actuated packages.',
    href: '/products/controls',
  },
] as const

const specialistLinks = [
  { label: 'Diaphragm valves', href: '/products/diaphragm-valves' },
  { label: 'Lined valves', href: '/products/lined-valves' },
  { label: 'Relief & reducing', href: '/products/relief-and-reducing-valves' },
  { label: 'Steam equipment', href: '/products/steam-equipment' },
] as const

export function HomeConcept() {
  return (
    <div className="pvsp-concept">
      <ConceptHeader />

      <main>
        {/* Compact opening: reveals the start of the catalogue above the desktop fold */}
        <section className="c-hero" aria-label="Introduction">
          <div className="c-wrap c-hero-grid">
            <div>
              <p className="c-kicker">Newbury, Berkshire · Industrial Flow Control</p>
              <h1>Industrial valves &amp; actuation</h1>
              <p className="c-deck">
                Valves, actuated packages and controls supplied for process, utility and plant duties across the UK.
              </p>
              <div className="c-actions">
                <Link className="c-btn c-btn-primary" href="/products">
                  Browse products
                </Link>
                <Link className="c-btn c-btn-line" href="/quote">
                  Request a quote →
                </Link>
              </div>
            </div>

            <div className="c-stage">
              <div className="c-cobalt-accent" aria-hidden="true" />
              <AssemblyCutout className="c-assembly-svg" />
              <span className="c-slot-caption">Cutout slot 01 · Actuated valve assembly</span>
            </div>
          </div>
        </section>

        {/* 01: Product ranges — one featured range + compact indexed list */}
        <section className="c-catalogue" aria-labelledby="concept-catalogue-heading">
          <div className="c-wrap">
            <div className="c-section-bar">
              <div>
                <p className="c-section-label">
                  <strong>01</strong>
                  <span>/ Product catalogue</span>
                </p>
                <h2 id="concept-catalogue-heading">Core ranges</h2>
              </div>
              <Link className="c-section-link" href="/products">
                View all ranges →
              </Link>
            </div>

            <div className="c-catalogue-grid">
              <article className="c-featured-range">
                <div className="c-range-meta">
                  <span>01 · Featured range</span>
                  <span>Cutout slot 02</span>
                </div>
                <div className="c-range-visual">
                  <BallValveCutout className="c-range-svg" />
                </div>
                <div>
                  <h3>Ball Valves</h3>
                  <p>
                    Three-piece and flanged ball valves including cryogenic, multi-port, V-port and tank-bottom
                    designs in stainless steel, carbon steel, bronze and alloys.
                  </p>
                </div>
                <div className="c-featured-foot">
                  <span>Example family: Worcester C44</span>
                  <Link href="/products/ball-valves">Explore ball valves →</Link>
                </div>
              </article>

              <div>
                <div className="c-range-list">
                  {secondaryRanges.map((range) => (
                    <Link className="c-range-row" key={range.href} href={range.href}>
                      <span className="c-row-num">{range.index}</span>
                      <div>
                        <h3>{range.title}</h3>
                        <p>{range.summary}</p>
                      </div>
                      <span className="c-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="c-specialist-strip">
                  <span className="c-mono">Specialist ranges</span>
                  <div className="c-specialist-links">
                    {specialistLinks.map((item) => (
                      <Link key={item.href} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02: Featured project — distinct editorial spread, no full-bleed colour fill */}
        <section className="c-project" aria-labelledby="concept-project-heading">
          <div className="c-wrap">
            <div className="c-section-bar">
              <div>
                <p className="c-section-label">
                  <strong>02</strong>
                  <span>/ Featured project</span>
                </p>
              </div>
              <Link className="c-section-link" href="/case-studies">
                All projects →
              </Link>
            </div>

            <div className="c-project-grid">
              <div className="c-project-stage">
                <div className="c-project-accent" aria-hidden="true" />
                <div className="c-project-slot" role="img" aria-label="Photo slot 03: completed actuated valve package">
                  <div className="c-project-slot-top">
                    <span>Photo slot 03</span>
                    <span>16 : 10</span>
                  </div>
                  <div className="c-project-slot-center">
                    <strong>Completed actuated package</strong>
                    <span>New commissioned workshop or site photograph</span>
                  </div>
                  <div className="c-project-slot-top">
                    <span>PVS Newbury</span>
                    <span>Awaiting approved image</span>
                  </div>
                </div>
              </div>

              <div className="c-project-copy">
                <p className="c-kicker">Actuated package · Example slot</p>
                <h2 id="concept-project-heading">Valves built to duty, ready for installation</h2>
                <p>
                  Placeholder project slot until an approved installation is selected. Designed to show the assembled
                  package alongside the exact valve, actuator and control scope PVS supplied.
                </p>

                <dl className="c-ledger">
                  <div>
                    <dt>Service</dt>
                    <dd>Actuated valve packages &amp; workshop modifications</dd>
                  </div>
                  <div>
                    <dt>Typical build</dt>
                    <dd>Quarter-turn valve, mounting bracket, actuator &amp; switchbox</dd>
                  </div>
                  <div>
                    <dt>Content status</dt>
                    <dd>Replace with approved customer application &amp; photography</dd>
                  </div>
                </dl>

                <div className="c-text-links">
                  <Link href="/services/actuated-valve-packages">Actuated valve packages →</Link>
                  <Link href="/services/valve-modifications">Valve modifications →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="c-footer">
        <div className="c-wrap c-footer-grid">
          <div>
            <strong>Process Valve Solutions Ltd</strong>
            <p>Unit 9, The Galloway Centre, Express Way, Newbury, Berkshire RG14 5TL, United Kingdom</p>
          </div>
          <div>
            <strong>Sales &amp; technical enquiries</strong>
            <p>
              <a href="tel:+441635528942">+44 (0) 1635 528942</a>
              <br />
              <a href="mailto:sales@pvs-valves.co.uk">sales@pvs-valves.co.uk</a>
            </p>
          </div>
          <div>
            <strong>Catalogue</strong>
            <nav className="c-footer-nav" aria-label="Footer">
              <Link href="/products">All products</Link>
              <Link href="/services">Services</Link>
              <Link href="/quote">Request a quote</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
