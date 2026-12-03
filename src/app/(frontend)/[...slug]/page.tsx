import { notFound, redirect } from 'next/navigation'
import React from 'react'
import { draftMode } from 'next/headers'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { RenderHero } from '@/heros/RenderHero'
import { findPublished, payload } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ slug: string[] }> }

async function loadPage(slug: string) {
  const docs = await findPublished('pages', { slug: { equals: slug } }, 2)
  return docs[0] || null
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  if (slug.length !== 1) return {}
  const page = await loadPage(slug[0])
  if (!page) return {}
  return pageMeta({
    title: page.meta?.title || `${page.title} | Process Valve Solutions`,
    description: page.meta?.description,
    path: `/${slug[0]}`,
    indexable: page.meta?.indexable,
  })
}

export default async function GeneralPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const url = `/${slug.map((part) => decodeURIComponent(part)).join('/')}`

  if (slug.length === 1 && slug[0] !== 'home') {
    const page = await loadPage(decodeURIComponent(slug[0]))
    if (page) {
      const company = slug[0] === 'contact' ? await getCachedGlobal('company', 0)() : null
      return (
        <article className="pvs-wrap pvs-page">
          {draft ? <LivePreviewListener /> : null}
          <h1>{page.title}</h1>
          {company ? (
            <p>
              {company.legalName}
              <br />
              {company.addressLine1}
              {company.addressLine2 ? `, ${company.addressLine2}` : ''}
              <br />
              {company.city}, {company.postcode}
              <br />
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
              <br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          ) : null}
          <RenderHero {...page.hero} />
          <RenderBlocks blocks={page.layout} />
        </article>
      )
    }
  }

  const cms = await payload()
  const found = await cms.find({
    collection: 'redirects',
    where: { from: { equals: url } },
    limit: 1,
    depth: 1,
  })
  const target = found.docs[0]?.to
  if (target?.type === 'custom' && target.url) redirect(target.url)
  if (target?.type === 'reference' && target.reference && typeof target.reference.value === 'object') {
    const value = target.reference.value
    if ('slug' in value && value.slug) {
      const relation = target.reference.relationTo
      if (relation === 'pages') redirect(value.slug === 'home' ? '/' : `/${value.slug}`)
      if (relation === 'product-categories') redirect(`/products/${value.slug}`)
      if (relation === 'services') redirect(`/services/${value.slug}`)
      if (relation === 'case-studies') redirect(`/case-studies/${value.slug}`)
      if (relation === 'product-families' && 'previewPath' in value && value.previewPath) {
        redirect(String(value.previewPath))
      }
    }
  }

  notFound()
}
