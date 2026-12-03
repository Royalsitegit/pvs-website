import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

export const revalidateFooter: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating footer`)
    try {
      revalidateTag('global_footer', 'max')
    } catch {
      // Seed scripts run outside a Next.js request.
    }
  }

  return doc
}
