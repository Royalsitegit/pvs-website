import type { CollectionAfterDeleteHook, CollectionBeforeChangeHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

type DocWithStatus = {
  _status?: string
  slug?: string
  previewPath?: string
}

export const revalidatePublished =
  (pathsFor: (args: { doc: DocWithStatus }) => string[]) =>
  ({
    doc,
    req: { payload, context },
  }: {
    doc: DocWithStatus
    req: { payload: { logger: { info: (msg: string) => void } }; context: { disableRevalidate?: boolean } }
  }) => {
    if (context.disableRevalidate || doc._status !== 'published') return doc
    try {
      for (const path of pathsFor({ doc })) {
        payload.logger.info(`Revalidating ${path}`)
        revalidatePath(path)
      }
      revalidateTag('sitemap', 'max')
    } catch {
      // Seed scripts and some admin saves run outside a Next.js request.
    }
    return doc
  }

export const revalidateDelete =
  (paths: string[]): CollectionAfterDeleteHook =>
  ({ req: { context } }) => {
    if (context.disableRevalidate) return
    try {
      for (const path of paths) revalidatePath(path)
      revalidateTag('sitemap', 'max')
    } catch {
      // Ignore when there is no Next.js request store.
    }
  }

export const setSimplePreviewPath =
  (prefix: string): CollectionBeforeChangeHook =>
  ({ data }) => {
    if (!data?.slug) return data
    return { ...data, previewPath: `${prefix}/${data.slug}` }
  }
