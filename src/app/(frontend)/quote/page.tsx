import React from 'react'

import { pageMeta } from '@/lib/meta'
import { QuoteForm } from './QuoteForm'

export const dynamic = 'force-dynamic'

type Args = { searchParams: Promise<{ product?: string; reference?: string }> }

export function generateMetadata() {
  return pageMeta({
    title: 'Request a quote | Process Valve Solutions',
    description: 'Send a valve or actuation enquiry to Process Valve Solutions in Newbury.',
    path: '/quote',
    indexable: false,
  })
}

export default async function QuotePage({ searchParams }: Args) {
  const { product = '', reference = '' } = await searchParams
  return (
    <div className="pvs-wrap pvs-page">
      <h1>Request a quote</h1>
      <p className="pvs-lead">
        Describe the duty and attach a drawing or nameplate photograph if you have one. A product reference from the
        catalogue is filled in when you use Request a quote on a product page.
      </p>
      <QuoteForm product={product} reference={reference} />
    </div>
  )
}
