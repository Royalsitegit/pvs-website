import Link from 'next/link'
import React from 'react'

import { findPublished, payload } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'

export const dynamic = 'force-dynamic'

type Args = { searchParams: Promise<{ q?: string }> }

export function generateMetadata() {
  return pageMeta({
    title: 'Search | Process Valve Solutions',
    description: 'Search Process Valve Solutions by manufacturer, series or model.',
    path: '/search',
    indexable: false,
  })
}

export default async function SearchPage({ searchParams }: Args) {
  const { q = '' } = await searchParams
  const term = q.trim()
  let families: Awaited<ReturnType<typeof findPublished<'product-families'>>> = []
  let categories: Awaited<ReturnType<typeof findPublished<'product-categories'>>> = []
  let services: Awaited<ReturnType<typeof findPublished<'services'>>> = []

  if (term) {
    const cms = await payload()
    const makers = await cms.find({
      collection: 'manufacturers',
      where: { name: { like: term } },
      limit: 20,
    })
    const makerIds = makers.docs.map((maker) => maker.id)
    families = await findPublished('product-families', {
      or: [
        { title: { like: term } },
        { reference: { like: term } },
        { summary: { like: term } },
        ...(makerIds.length ? [{ manufacturer: { in: makerIds } }] : []),
      ],
    })
    categories = await findPublished('product-categories', {
      or: [{ title: { like: term } }, { summary: { like: term } }],
    })
    services = await findPublished('services', {
      or: [{ title: { like: term } }, { summary: { like: term } }],
    })
  }

  return (
    <div className="pvs-wrap pvs-page">
      <h1>Search</h1>
      <form className="pvs-search" action="/search" method="get">
        <label className="pvs-sr" htmlFor="search-q">
          Search
        </label>
        <input id="search-q" name="q" defaultValue={term} placeholder="Manufacturer, series or model" />
        <button type="submit">Search</button>
      </form>
      {!term ? <p>Enter a manufacturer, series or model.</p> : null}
      {term && !families.length && !categories.length && !services.length ? (
        <p>No published results for “{term}”.</p>
      ) : null}
      {families.map((product) => {
        const category = product.category
        const href =
          product.previewPath ||
          (category && typeof category === 'object' ? `/products/${category.slug}/${product.slug}` : '/products')
        return (
          <Link className="pvs-result" key={product.id} href={href}>
            <p className="pvs-kicker">Product</p>
            <h2>{product.title}</h2>
            {product.reference ? <p>Reference {product.reference}</p> : null}
            <p>{product.summary}</p>
          </Link>
        )
      })}
      {categories.map((category) => (
        <Link className="pvs-result" key={category.id} href={`/products/${category.slug}`}>
          <p className="pvs-kicker">Category</p>
          <h2>{category.title}</h2>
          <p>{category.summary}</p>
        </Link>
      ))}
      {services.map((service) => (
        <Link className="pvs-result" key={service.id} href={`/services/${service.slug}`}>
          <p className="pvs-kicker">Service</p>
          <h2>{service.title}</h2>
          <p>{service.summary}</p>
        </Link>
      ))}
    </div>
  )
}
