import Link from 'next/link'
import React from 'react'

import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return pageMeta({
    title: 'Case studies | Process Valve Solutions',
    description: 'Examples of actuated valve packages and valve work supplied by Process Valve Solutions.',
    path: '/case-studies',
  })
}

export default async function CaseStudiesPage() {
  const studies = await findPublished('case-studies', {}, 0)
  return (
    <div className="pvs-wrap pvs-page">
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>Case studies</span>
      </nav>
      <h1>Case studies</h1>
      <div className="pvs-grid">
        {studies.map((study) => (
          <Link className="pvs-card" key={study.id} href={`/case-studies/${study.slug}`}>
            <h2>{study.title}</h2>
            <p>{study.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
