import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { EditorialBlocks } from '@/blocks/editorial/Component'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'
import { draftMode } from 'next/headers'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const doc = (await findPublished('services', { slug: { equals: slug } }, 2))[0]
  if (!doc) return {}
  return pageMeta({
    title: doc.meta?.title || `${doc.title} | Process Valve Solutions`,
    description: doc.meta?.description || doc.summary,
    path: `/services/${slug}`,
    indexable: doc.meta?.indexable,
  })
}

export default async function ServicePage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const doc = (await findPublished('services', { slug: { equals: slug } }, 2))[0]
  if (!doc) notFound()
  return (
    <div className="pvs-wrap pvs-page">
      {draft ? <LivePreviewListener /> : null}
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <span>{doc.title}</span>
      </nav>
      <h1>{doc.title}</h1>
      {doc.summary ? <p className="pvs-lead">{doc.summary}</p> : null}
      <EditorialBlocks blocks={doc.layout as never} />
    </div>
  )
}
