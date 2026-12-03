'use server'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

const allowed = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])

export type EnquiryState = { ok: boolean; message: string }

export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  if (String(formData.get('website') || '').trim()) {
    return { ok: true, message: 'Thank you. Your enquiry has been received.' }
  }

  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim()
  const requirements = String(formData.get('requirements') || '').trim()
  const productName = String(formData.get('productName') || '').trim()
  const productReference = String(formData.get('productReference') || '').trim()
  const company = String(formData.get('company') || '').trim()
  const phone = String(formData.get('phone') || '').trim()

  if (!name || !email || !requirements || !email.includes('@')) {
    return { ok: false, message: 'Enter your name, email and a description of the requirements.' }
  }

  const file = formData.get('attachment')
  const payload = await getPayload({ config: configPromise })
  let attachment: number | undefined

  if (file instanceof File && file.size > 0) {
    if (!allowed.has(file.type) || file.size > 8 * 1024 * 1024) {
      return { ok: false, message: 'Attach a JPG, PNG, WEBP or PDF no larger than 8 MB.' }
    }
    const media = await payload.create({
      collection: 'media',
      overrideAccess: true,
      data: { alt: `Enquiry attachment from ${name}` },
      file: {
        data: Buffer.from(await file.arrayBuffer()),
        mimetype: file.type,
        name: file.name,
        size: file.size,
      },
    })
    attachment = media.id
  }

  const subject = productReference
    ? `Quote: ${productName || 'Product'} (${productReference})`
    : productName
      ? `Quote: ${productName}`
      : `Quote enquiry from ${name}`

  await payload.create({
    collection: 'enquiries',
    overrideAccess: true,
    data: {
      subject,
      productName,
      productReference,
      name,
      company,
      email,
      phone,
      requirements,
      attachment,
      status: 'new',
    },
  })

  let emailed = false
  if (process.env.SMTP_HOST && process.env.QUOTE_TO) {
    const nodemailer = await import('nodemailer')
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
    })
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.QUOTE_TO,
      replyTo: email,
      subject,
      text: [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Product: ${productName}`,
        `Reference: ${productReference}`,
        '',
        requirements,
      ].join('\n'),
    })
    emailed = true
  }

  return {
    ok: true,
    message: emailed
      ? 'Thank you. Your enquiry has been sent to the sales team.'
      : 'Thank you. Your enquiry is saved in the admin. Email delivery is not configured on this server yet.',
  }
}
