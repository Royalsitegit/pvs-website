'use client'

import React, { useActionState } from 'react'

import { submitEnquiry, type EnquiryState } from './actions'

const initial: EnquiryState = { ok: false, message: '' }

export function QuoteForm({ product, reference }: { product: string; reference: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial)

  return (
    <form className="pvs-form" action={action}>
      <label className="pvs-honeypot" htmlFor="website">
        Website
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        Product
        <input name="productName" defaultValue={product} />
      </label>
      <label>
        Reference
        <input name="productReference" defaultValue={reference} />
      </label>
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Company
        <input name="company" />
      </label>
      <label>
        Email
        <input name="email" type="email" required />
      </label>
      <label>
        Phone
        <input name="phone" />
      </label>
      <label>
        Requirements
        <textarea name="requirements" rows={6} required placeholder="Size, material, pressure, duty and quantity" />
      </label>
      <label>
        Drawing or nameplate photograph
        <input name="attachment" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send enquiry'}
      </button>
      {state.message ? <p className={state.ok ? 'pvs-note' : 'pvs-note'}>{state.message}</p> : null}
    </form>
  )
}
