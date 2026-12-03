import Link from 'next/link'
import React from 'react'

import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return pageMeta({
    title: 'Services | Process Valve Solutions',
    description: 'Actuated valve packages and valve modifications.',
    path: '/services',
  })
}

export default async function ServicesPage() {
  const services = await findPublished('services', {}, 0)
  return (
    <div className="pvs-wrap pvs-page">
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>Services</span>
      </nav>
      <h1>Services</h1>
      <div className="pvs-grid">
        {services.map((service) => (
          <Link className="pvs-card" key={service.id} href={`/services/${service.slug}`}>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
