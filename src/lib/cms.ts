import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type CollectionSlug, type Where } from 'payload'

export async function payload() {
  return getPayload({ config: configPromise })
}

export async function findPublished<T extends CollectionSlug>(
  collection: T,
  where: Where,
  depth = 2,
) {
  const { isEnabled: draft } = await draftMode()
  const cms = await payload()
  const result = await cms.find({
    collection,
    where,
    depth,
    draft,
    overrideAccess: draft,
    limit: 100,
    pagination: false,
  })
  return result.docs
}

export function siteIsIndexable() {
  return process.env.NEXT_PUBLIC_INDEXABLE === 'true'
}
