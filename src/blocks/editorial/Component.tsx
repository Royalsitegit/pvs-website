import React from 'react'

import RichText from '@/components/RichText'
import type { Media } from '@/payload-types'

type Block = {
  blockType: string
  id?: string | null
  richText?: unknown
  image?: Media | string | null
  imagePosition?: 'right' | 'left' | 'above' | null
  heading?: string | null
  images?: (Media | string)[] | null
  rows?: { label: string; value: string; id?: string | null }[] | null
  files?: { label: string; file: Media | string; id?: string | null }[] | null
  products?: ({ title?: string | null; previewPath?: string | null; reference?: string | null } | string)[] | null
  text?: string | null
  label?: string | null
  product?: { title?: string | null; reference?: string | null } | string | null
}

const mediaUrl = (file: Media | string | null | undefined) =>
  file && typeof file === 'object' ? file.url : null

export function EditorialBlocks({ blocks }: { blocks?: Block[] | null }) {
  if (!blocks?.length) return null

  return (
    <div className="pvs-blocks">
      {blocks.map((block, index) => {
        const key = block.id || index
        if (block.blockType === 'textImage') {
          const src = mediaUrl(block.image)
          return (
            <section key={key} className={`pvs-text-image is-${block.imagePosition || 'right'}`}>
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={typeof block.image === 'object' ? block.image?.alt || '' : ''} />
              ) : null}
              {block.richText ? <RichText data={block.richText as never} enableGutter={false} /> : null}
            </section>
          )
        }
        if (block.blockType === 'gallery') {
          return (
            <section key={key} className="pvs-gallery">
              {block.heading ? <h2>{block.heading}</h2> : null}
              <div>
                {(block.images || []).map((image, imageIndex) => {
                  const src = mediaUrl(image)
                  if (!src) return null
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={imageIndex}
                      src={src}
                      alt={typeof image === 'object' ? image.alt || '' : ''}
                    />
                  )
                })}
              </div>
            </section>
          )
        }
        if (block.blockType === 'technicalTable' && block.rows?.length) {
          return (
            <section key={key} className="pvs-table-block">
              {block.heading ? <h2>{block.heading}</h2> : null}
              <dl className="pvs-spec">
                {block.rows.map((row) => (
                  <div key={row.id || row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )
        }
        if (block.blockType === 'downloads' && block.files?.length) {
          return (
            <section key={key} className="pvs-downloads">
              {block.heading ? <h2>{block.heading}</h2> : null}
              <ul>
                {block.files.map((file) => {
                  const href = mediaUrl(file.file)
                  if (!href) return null
                  return (
                    <li key={file.id || file.label}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {file.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        }
        if (block.blockType === 'relatedProducts' && block.products?.length) {
          return (
            <section key={key}>
              {block.heading ? <h2>{block.heading}</h2> : null}
              <ul className="pvs-related">
                {block.products.map((product) => {
                  if (!product || typeof product !== 'object' || !product.previewPath) return null
                  return (
                    <li key={product.previewPath}>
                      <a href={product.previewPath}>
                        {product.title}
                        {product.reference ? <span> {product.reference}</span> : null}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        }
        if (block.blockType === 'quoteButton') {
          const product = block.product && typeof block.product === 'object' ? block.product : null
          const params = new URLSearchParams()
          if (product?.title) params.set('product', product.title)
          if (product?.reference) params.set('reference', product.reference)
          const href = `/quote${params.toString() ? `?${params}` : ''}`
          return (
            <section key={key} className="pvs-quote-band">
              {block.heading ? <h2>{block.heading}</h2> : null}
              {block.text ? <p>{block.text}</p> : null}
              <a className="pvs-button" href={href}>
                {block.label || 'Request a quote'}
              </a>
            </section>
          )
        }
        return null
      })}
    </div>
  )
}
