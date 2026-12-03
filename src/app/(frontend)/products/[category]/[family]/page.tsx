import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { ProductFamilyView } from '@/components/catalogue/ProductFamilyView'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { findPublished } from '@/lib/cms'
import { pageMeta } from '@/lib/meta'
import { draftMode } from 'next/headers'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ category: string; family: string }> }

async function loadFamily(category: string, family: string) {
  const docs = await findPublished('product-families', { slug: { equals: family } }, 2)
  return (
    docs.find((doc) => {
      const cat = doc.category
      return cat && typeof cat === 'object' && cat.slug === category
    }) || null
  )
}

export async function generateMetadata({ params }: Args) {
  const { category, family } = await params
  const doc = await loadFamily(category, family)
  if (!doc) return {}
  return pageMeta({
    title: doc.meta?.title || `${doc.title} | Process Valve Solutions`,
    description: doc.meta?.description || doc.summary,
    path: `/products/${category}/${family}`,
    indexable: doc.meta?.indexable,
  })
}

export default async function ProductFamilyPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { category, family } = await params
  const doc = await loadFamily(category, family)
  if (!doc) notFound()

  return (
    <div className="pvs-wrap pvs-page">
      {draft ? <LivePreviewListener /> : null}
      <ProductFamilyView product={doc} />
      <p>
        <Link href={`/products/${category}`}>Back to category</Link>
      </p>
    </div>
  )
}
