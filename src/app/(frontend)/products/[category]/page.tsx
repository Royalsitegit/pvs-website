import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'
import { draftMode } from 'next/headers'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ category: string }> }

export async function generateMetadata({ params }: Args) {
  const { category } = await params
  const docs = await findPublished('product-categories', { slug: { equals: category } }, 1)
  const doc = docs[0]
  if (!doc) return {}
  return pageMeta({
    title: doc.meta?.title || `${doc.title} | Process Valve Solutions`,
    description: doc.meta?.description || doc.summary,
    path: `/products/${category}`,
    indexable: doc.meta?.indexable,
  })
}

export default async function CategoryPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { category } = await params
  const docs = await findPublished('product-categories', { slug: { equals: category } }, 2)
  const doc = docs[0]
  if (!doc) notFound()
  const products = await findPublished('product-families', {}, 1)
  const inCategory = products.filter((product) => {
    const cat = product.category
    return cat && typeof cat === 'object' && cat.slug === category
  })

  return (
    <div className="pvs-wrap pvs-page">
      {draft ? <LivePreviewListener /> : null}
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <span>{doc.title}</span>
      </nav>
      <h1>{doc.title}</h1>
      <p className="pvs-lead">{doc.summary}</p>
      {doc.body ? <p>{doc.body}</p> : null}
      <div className="pvs-grid">
        {inCategory.map((product) => (
          <Link className="pvs-card" key={product.id} href={`/products/${category}/${product.slug}`}>
            <h2>{product.title}</h2>
            {product.reference ? <p>Reference {product.reference}</p> : null}
            <p>{product.summary}</p>
          </Link>
        ))}
      </div>
      {!inCategory.length ? <p>No published product families in this category yet.</p> : null}
      <section className="pvs-section pvs-split">
        <div>
          <h2>Related services</h2>
          {(doc.relatedServices || []).map((service) =>
            service && typeof service === 'object' ? (
              <p key={service.id}>
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </p>
            ) : null,
          )}
        </div>
        <div>
          <h2>Related case studies</h2>
          {(doc.relatedCaseStudies || []).map((study) =>
            study && typeof study === 'object' ? (
              <p key={study.id}>
                <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
              </p>
            ) : null,
          )}
        </div>
      </section>
    </div>
  )
}
