import type { Metadata } from 'next'

import { ProductA } from '@/previews/a/ProductA'

export const metadata: Metadata = {
  title: 'A · Worcester C44',
  robots: { index: false, follow: false },
}

export default function PreviewAProductPage() {
  return <ProductA />
}
