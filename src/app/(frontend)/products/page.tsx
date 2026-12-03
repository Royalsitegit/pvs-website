import Link from 'next/link'
import React from 'react'

import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  return pageMeta({
    title: 'Products | Process Valve Solutions',
    description: 'Ball valves, butterfly valves, gate, globe and check valves, actuators and controls.',
    path: '/products',
  })
}

export default async function ProductsPage() {
  const categories = await findPublished('product-categories', {}, 0)
  const ordered = [...categories].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
  return (
    <div className="pvs-wrap pvs-page">
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>Products</span>
      </nav>
      <h1>Products</h1>
      <p className="pvs-lead">
        Browse by valve type, or search by manufacturer, series or model if you already know the product.
      </p>
      <div className="pvs-grid">
        {ordered.map((category) => (
          <Link className="pvs-card" key={category.id} href={`/products/${category.slug}`}>
            <h2>{category.title}</h2>
            <p>{category.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
