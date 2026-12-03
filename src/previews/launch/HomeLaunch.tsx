import Link from 'next/link'
import React from 'react'

import { LaunchChrome } from '@/previews/launch/LaunchChrome'
import { PhotoSlot } from '@/previews/launch/PhotoSlot'

import './launch.css'

const ranges = [
  { label: 'Ball valves', href: '/products/ball-valves', slot: 'Ball valve' },
  { label: 'Butterfly valves', href: '/products/butterfly-valves', slot: 'Butterfly valve' },
  { label: 'Gate, globe & check', href: '/products/gate-globe-and-check', slot: 'Gate / globe / check' },
  { label: 'Actuators', href: '/products/actuators', slot: 'Actuator' },
  { label: 'Controls', href: '/products/controls', slot: 'Controls' },
] as const

export function HomeLaunch() {
  return (
    <div className="pvsp-launch">
      <LaunchChrome />

      <main>
        <section className="hero" aria-label="Introduction">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>Industrial valves &amp; actuation</h1>
              <p className="deck">
                Valves, actuated packages and controls supplied from Newbury for process and plant duties.
              </p>
              <div className="actions">
                <Link className="btn primary" href="/products">
                  Browse products
                </Link>
                <Link className="btn ghost" href="/quote">
                  Request a quote
                </Link>
              </div>
            </div>
            <div className="hero-media">
              <PhotoSlot ratio="hero" label="Valve + actuator assembly" />
            </div>
          </div>
        </section>

        <section className="ranges-section" aria-labelledby="ranges-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="ranges-heading">Product ranges</h2>
              <p>Browse the main catalogue by valve type, actuator or controls.</p>
            </div>
            <div className="ranges">
              {ranges.map((range) => (
                <Link className="range" key={range.href} href={range.href}>
                  <PhotoSlot label={range.slot} />
                  <span>{range.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="project-section" aria-labelledby="project-heading">
          <div className="wrap project-grid">
            <PhotoSlot ratio="project" label="Featured project" />
            <div className="project-copy">
              <p className="eyebrow">Featured project</p>
              <h2 id="project-heading">Actuated valve package</h2>
              <p>
                Placeholder until an approved project is selected. Intended story: valves assembled with actuators,
                mounting kits and controls for a process duty.
              </p>
              <Link className="btn ghost" href="/case-studies">
                View projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div>
            <strong>Process Valve Solutions Ltd</strong>
            <p>Unit 9, The Galloway Centre, Express Way, Newbury, Berkshire RG14 5TL, United Kingdom</p>
          </div>
          <div>
            <a href="tel:+441635528942">+44 (0) 1635 528942</a>
            <br />
            <a href="mailto:sales@pvs-valves.co.uk">sales@pvs-valves.co.uk</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
