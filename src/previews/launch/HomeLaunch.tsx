import Link from 'next/link'
import React from 'react'

import { LaunchChrome } from '@/previews/launch/LaunchChrome'

import './launch.css'

const ranges = [
  {
    label: 'Ball valves',
    href: '/products/ball-valves',
    placeholder: 'Photo needed: single stainless ball valve, studio, plain background',
  },
  {
    label: 'Butterfly valves',
    href: '/products/butterfly-valves',
    placeholder: 'Photo needed: wafer butterfly valve, studio, plain background',
  },
  {
    label: 'Gate, globe & check',
    href: '/products/gate-globe-and-check',
    placeholder: 'Photo needed: flanged gate or globe valve, studio, plain background',
  },
  {
    label: 'Actuators',
    href: '/products/actuators',
    image: '/brand/valve-actuator-assembly.jpg',
    imageAlt: 'Stainless ball valve with blue pneumatic actuator and switchbox',
  },
  {
    label: 'Controls',
    href: '/products/controls',
    placeholder: 'Photo needed: switchbox or solenoid assembly, studio, plain background',
  },
] as const

export function HomeLaunch() {
  return (
    <div className="pvsp-launch">
      <LaunchChrome />

      <main>
        <section className="hero wrap" aria-label="Introduction">
          <div className="hero-copy">
            <h1>Industrial valves &amp; actuation</h1>
            <p className="deck">
              Industrial valves, actuated packages and controls supplied from Newbury for process and plant duties.
            </p>
            <div className="actions">
              <Link className="btn primary" href="/products">
                Browse products
              </Link>
              <Link className="btn secondary" href="/quote">
                Request a quote
              </Link>
            </div>
          </div>
          <div className="hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/valve-actuator-assembly.jpg"
              alt="Stainless steel ball valve assembled with a blue pneumatic actuator and position switchbox"
            />
          </div>
        </section>

        <section className="section" aria-labelledby="ranges-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="ranges-heading">Product ranges</h2>
              <p>Short labels and a clear photograph for each main range.</p>
            </div>
            <div className="ranges">
              {ranges.map((range) => (
                <Link className="range" key={range.href} href={range.href}>
                  <div className="range-frame">
                    {'image' in range ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={range.image} alt={range.imageAlt} />
                    ) : (
                      <div className="range-ph" role="img" aria-label={range.placeholder}>
                        {range.placeholder}
                      </div>
                    )}
                  </div>
                  <span>{range.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap project" aria-labelledby="project-heading">
          <div className="project-media">
            <div
              className="range-ph"
              role="img"
              aria-label="Placeholder: approved project photograph of a completed actuated valve package"
            >
              Placeholder — supply an approved project photograph of a completed actuated valve package on site or
              on the workshop bench, with a short caption of what PVS supplied.
            </div>
          </div>
          <div className="project-copy">
            <p className="eyebrow">Project example</p>
            <h2 id="project-heading">Actuated valve package</h2>
            <p>
              Placeholder copy until you approve a project. Example direction: Worcester ball valves assembled with
              Norbro actuators, mounting kits and switchboxes for a process duty.
            </p>
            <Link className="btn secondary" href="/case-studies">
              View projects
            </Link>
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
