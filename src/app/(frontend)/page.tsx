import Link from 'next/link'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { pageMeta } from '@/lib/meta'
import { findPublished } from '@/lib/cms'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { draftMode } from 'next/headers'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const home = await getCachedGlobal('homepage', 0)()
  return pageMeta({
    title: `${home.headline} | Process Valve Solutions`,
    description: home.intro,
    path: '/',
  })
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()
  const [home, categories, services, studies] = await Promise.all([
    getCachedGlobal('homepage', 1)(),
    findPublished('product-categories', {}, 1),
    findPublished('services', {}, 0),
    findPublished('case-studies', {}, 0),
  ])

  const ordered = [...categories].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
  const primary = ordered.filter((category) => category.placement === 'primary')
  const specialist = ordered.filter((category) => category.placement === 'specialist')
  const image = home.image && typeof home.image === 'object' ? home.image : null

  return (
    <div className="pvs-wrap">
      {draft ? <LivePreviewListener /> : null}
      <section className="pvs-hero">
        <div className="pvs-hero-copy">
          <p className="pvs-kicker">Process Valve Solutions Ltd, Newbury</p>
          <h1>{home.headline}</h1>
          <p>{home.intro}</p>
          <div className="pvs-actions">
            <Link className="pvs-button" href="/products">
              Browse products
            </Link>
            <Link className="pvs-button secondary" href="/quote">
              Request a quote
            </Link>
          </div>
        </div>
        {image?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.url} alt={image.alt || 'Process plant pipework and valves'} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/brand/plant.jpg" alt="Process plant pipework and valves" />
        )}
      </section>

      <section className="pvs-section">
        <h2>Product ranges</h2>
        <div className="pvs-grid">
          {primary.map((category) => (
            <Link className="pvs-card" key={category.id} href={`/products/${category.slug}`}>
              <h2>{category.title}</h2>
              <p>{category.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {specialist.length ? (
        <section className="pvs-section">
          <h2>Specialist valves</h2>
          <div className="pvs-grid">
            {specialist.map((category) => (
              <Link className="pvs-card specialist" key={category.id} href={`/products/${category.slug}`}>
                <h2>{category.title}</h2>
                <p>{category.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="pvs-section pvs-split">
        <div>
          <h2>Services</h2>
          <p>Actuated packages and valve modifications sit with the services team, alongside the catalogue.</p>
          {services.map((service) => (
            <p key={service.id}>
              <Link href={`/services/${service.slug}`}>{service.title}</Link>
            </p>
          ))}
          <Link className="pvs-button" href="/services">
            Explore services
          </Link>
        </div>
        <div>
          <h2>Examples of our work</h2>
          {studies.map((study) => (
            <p key={study.id}>
              <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
            </p>
          ))}
          <Link className="pvs-button" href="/case-studies">
            See case studies
          </Link>
        </div>
      </section>
    </div>
  )
}
