import Link from 'next/link'
import React from 'react'

import RichText from '@/components/RichText'

type Named = { name?: string | null; title?: string | null; slug?: string | null }
type MediaFile = { url?: string | null; alt?: string | null; mimeType?: string | null }

export type ProductFamilyViewData = {
  title: string
  reference?: string | null
  summary?: string | null
  description?: unknown
  familyType?: string | null
  manufacturer?: Named | string | null
  category?: Named | string | null
  photos?: (MediaFile | string)[] | null
  documents?:
    | {
        label: string
        kind?: string | null
        file?: MediaFile | string | null
        id?: string | null
      }[]
    | null
  specs?: Record<string, string | null | undefined> | null
  ball?: Record<string, string | null | undefined> | null
  butterfly?: Record<string, string | null | undefined> | null
  gateGlobeCheck?: Record<string, string | null | undefined> | null
  actuator?: Record<string, string | null | undefined> | null
  controls?: Record<string, string | null | undefined> | null
  lined?: Record<string, string | null | undefined> | null
}

const commonLabels: Record<string, string> = {
  sizes: 'Sizes',
  pressureRatings: 'Pressure ratings',
  temperatureRange: 'Temperature range',
  materials: 'Materials',
  endConnections: 'End connections',
  bore: 'Bore',
  operation: 'Operation',
  approvals: 'Approvals and standards',
  actuationOptions: 'Actuation options',
}

const specificLabels: Record<string, Record<string, string>> = {
  ball: {
    bodyMaterials: 'Body and connector materials',
    ballMaterials: 'Ball materials',
    seatMaterials: 'Seat materials',
    stemMaterials: 'Stem materials',
    ports: 'Ports',
    fireSafe: 'Fire-safe options',
  },
  butterfly: {
    design: 'Design',
    bodyStyle: 'Body style',
    bodyMaterials: 'Body materials',
    discMaterials: 'Disc materials',
    linerMaterials: 'Seat or liner',
  },
  gateGlobeCheck: {
    valveType: 'Valve type',
    trim: 'Trim',
    standard: 'Design standard',
  },
  actuator: {
    power: 'Power',
    action: 'Action',
    angle: 'Travel',
    mounting: 'Mounting',
  },
  controls: {
    deviceType: 'Device type',
    signals: 'Signals and interfaces',
  },
  lined: {
    lining: 'Lining',
    valveTypes: 'Valve types',
  },
}

function filled(group?: Record<string, string | null | undefined> | null) {
  if (!group) return []
  return Object.entries(group).filter(([, value]) => typeof value === 'string' && value.trim())
}

function SpecList({
  group,
  labels,
}: {
  group?: Record<string, string | null | undefined> | null
  labels: Record<string, string>
}) {
  const rows = filled(group)
  if (!rows.length) return null
  return (
    <dl className="pvs-spec">
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt>{labels[key] || key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * Shared product family layout.
 * Change this file to change the design of every product family page.
 * Empty fields and empty groups are not rendered.
 */
export function ProductFamilyView({ product }: { product: ProductFamilyViewData }) {
  const manufacturer = product.manufacturer && typeof product.manufacturer === 'object' ? product.manufacturer : null
  const category = product.category && typeof product.category === 'object' ? product.category : null
  const photos = (product.photos || []).filter((photo): photo is MediaFile => typeof photo === 'object' && !!photo?.url)
  const documents = (product.documents || []).filter((doc) => doc.file && typeof doc.file === 'object' && doc.file.url)
  const specificKey = product.familyType && specificLabels[product.familyType] ? product.familyType : null
  const specific = specificKey ? (product[specificKey as keyof ProductFamilyViewData] as ProductFamilyViewData['ball']) : null
  const quote = new URLSearchParams()
  quote.set('product', product.title)
  if (product.reference) quote.set('reference', product.reference)

  return (
    <article className="pvs-product">
      <nav className="pvs-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        {category?.slug ? <Link href={`/products/${category.slug}`}>{category.title}</Link> : null}
        <span>{product.title}</span>
      </nav>
      <header className="pvs-product-head">
        <p className="pvs-kicker">{manufacturer?.name || 'Product family'}</p>
        <h1>{product.title}</h1>
        {product.reference ? <p className="pvs-ref">Reference {product.reference}</p> : null}
        {product.summary ? <p className="pvs-lead">{product.summary}</p> : null}
        <a className="pvs-button" href={`/quote?${quote.toString()}`}>
          Request a quote
        </a>
      </header>
      {photos.length ? (
        <div className="pvs-photos">
          {photos.map((photo) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={photo.url} src={photo.url || ''} alt={photo.alt || product.title} />
          ))}
        </div>
      ) : null}
      {product.description ? <RichText data={product.description as never} enableGutter={false} /> : null}
      <SpecList group={product.specs} labels={commonLabels} />
      {specificKey ? <SpecList group={specific} labels={specificLabels[specificKey]} /> : null}
      {documents.length ? (
        <section className="pvs-downloads">
          <h2>Datasheets and drawings</h2>
          <ul>
            {documents.map((doc) => (
              <li key={doc.id || doc.label}>
                <a href={(doc.file as MediaFile).url || '#'} target="_blank" rel="noopener noreferrer">
                  {doc.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
