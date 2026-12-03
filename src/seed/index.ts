import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'

import config from '../payload.config'
import { legacyRedirects } from '../redirects/legacy'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const brand = path.resolve(dirname, '../../public/brand')

function richText(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((paragraph) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: [
          {
            type: 'text',
            text: paragraph,
            version: 1,
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
          },
        ],
      })),
    },
  }
}

async function upload(payload: Awaited<ReturnType<typeof getPayload>>, fileName: string, alt: string, mime: string) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: fileName } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0]
  const data = fs.readFileSync(path.join(brand, fileName))
  return payload.create({
    collection: 'media',
    data: { alt },
    file: { data, name: fileName, mimetype: mime, size: data.length },
  })
}

async function main() {
  const payload = await getPayload({ config })
  const email = process.env.SEED_ADMIN_EMAIL || 'editor@pvs.local'
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!password) throw new Error('Set SEED_ADMIN_PASSWORD in .env before seeding.')

  const users = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 })
  if (!users.docs[0]) {
    await payload.create({ collection: 'users', data: { email, password, name: 'PVS editor' } })
    payload.logger.info(`Created admin user ${email}`)
  }

  const logo = await upload(payload, 'pvs-logo.png', 'Process Valve Solutions Ltd', 'image/png')
  const plant = await upload(payload, 'plant.jpg', 'Process plant pipework and valves', 'image/jpeg')
  const worcester = await upload(payload, 'worcester.png', 'Worcester Controls ball valve range', 'image/png')
  const datasheet = await upload(
    payload,
    'worcester-44-459.pdf',
    'Worcester Controls Series 44/459 datasheet PB105 Rev 06/03',
    'application/pdf',
  )

  await payload.updateGlobal({
    slug: 'company',
    data: {
      legalName: 'Process Valve Solutions Ltd',
      phone: '+44 (0) 1635 528942',
      phoneHref: '+441635528942',
      fax: '+44 (0) 1635 522176',
      email: 'sales@pvs-valves.co.uk',
      addressLine1: 'Unit 9, The Galloway Centre',
      addressLine2: 'Express Way',
      city: 'Newbury',
      county: 'Berkshire',
      postcode: 'RG14 5TL',
      country: 'United Kingdom',
    },
  })

  await payload.updateGlobal({
    slug: 'homepage',
    data: {
      headline: 'Industrial Valves & Actuation',
      intro:
        'Process Valve Solutions Ltd supplies industrial valves, actuated valve packages and controls from Newbury, Berkshire. Browse the catalogue, review technical documents and send a quote enquiry with your duty and drawings.',
      image: plant.id,
    },
  })

  const nav = (items: { label: string; url: string }[]) =>
    items.map((item) => ({
      link: { type: 'custom' as const, label: item.label, url: item.url },
    }))

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: nav([
        { label: 'Products', url: '/products' },
        { label: 'Services', url: '/services' },
        { label: 'Case studies', url: '/case-studies' },
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact' },
      ]),
    },
  })
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      navItems: nav([
        { label: 'Ball valves', url: '/products/ball-valves' },
        { label: 'Butterfly valves', url: '/products/butterfly-valves' },
        { label: 'Actuators', url: '/products/actuators' },
        { label: 'Request a quote', url: '/quote' },
      ]),
    },
  })

  const categories = [
    ['Ball Valves', 'ball-valves', 'primary', 1, 'Three-piece and flanged ball valves, including multi-port, cryogenic, V-port and tank-bottom designs, in carbon steel, stainless steel, special alloys and bronze.'],
    ['Butterfly Valves', 'butterfly-valves', 'primary', 2, 'Concentric rubber-seated, high-performance double-offset and triple-offset butterfly valves, in wafer, lugged and double-flanged bodies.'],
    ['Gate, Globe & Check Valves', 'gate-globe-and-check', 'primary', 3, 'Gate, globe and check valves to API designs, in carbon steel, stainless steel and alloy steel, with screwed, butt-weld, socket-weld or flanged ends.'],
    ['Actuators', 'actuators', 'primary', 4, 'Pneumatic, hydraulic and electric actuators for quarter-turn and multi-turn valves, including mounting kits and accessories.'],
    ['Controls', 'controls', 'primary', 5, 'Switchboxes, solenoid valves, air filter regulators and positioners used to complete an actuated valve package.'],
    ['Diaphragm Valves', 'diaphragm-valves', 'specialist', 6, 'Weir and straight-through diaphragm valves for duties where the valve mechanism stays out of the process.'],
    ['Lined Valves', 'lined-valves', 'specialist', 7, 'Ball, butterfly, diaphragm and check valves with a fluoropolymer lining such as PFA, ECTFE or PVDF for corrosive duties.'],
    ['Relief & Reducing Valves', 'relief-and-reducing-valves', 'specialist', 8, 'Pressure relief and pressure reducing valves, including ASME VIII and API designs, sized for the application.'],
    ['Steam Equipment', 'steam-equipment', 'specialist', 9, 'Control valves, steam traps, globe valves and check valves for steam duties.'],
  ] as const

  const categoryIds: Record<string, number> = {}
  for (const [title, slug, placement, sortOrder, summary] of categories) {
    const found = await payload.find({ collection: 'product-categories', where: { slug: { equals: slug } }, limit: 1, draft: true })
    const data = {
      title,
      slug,
      placement,
      sortOrder,
      summary,
      body: summary,
      _status: 'published' as const,
      meta: {
        title: `${title} | Process Valve Solutions`,
        description: summary,
        indexable: true,
      },
    }
    const doc = found.docs[0]
      ? await payload.update({ collection: 'product-categories', id: found.docs[0].id, data, draft: false })
      : await payload.create({ collection: 'product-categories', data, draft: false })
    categoryIds[slug] = doc.id
  }

  const makerFound = await payload.find({ collection: 'manufacturers', where: { slug: { equals: 'worcester' } }, limit: 1 })
  const worcesterMaker = makerFound.docs[0]
    ? makerFound.docs[0]
    : await payload.create({
        collection: 'manufacturers',
        data: {
          name: 'Worcester Controls',
          slug: 'worcester',
          summary: 'Flowserve Worcester ball valves, including the Series 44 three-piece range.',
          logo: worcester.id,
        },
      })

  const ebroFound = await payload.find({ collection: 'manufacturers', where: { slug: { equals: 'ebro' } }, limit: 1 })
  if (!ebroFound.docs[0]) {
    await payload.create({
      collection: 'manufacturers',
      data: {
        name: 'EBRO',
        slug: 'ebro',
        summary: 'Butterfly valves, including wafer, lugged, high-performance and lined designs.',
      },
    })
  }

  const family = await payload.find({
    collection: 'product-families',
    where: { slug: { equals: 'worcester-c44' } },
    limit: 1,
    draft: true,
  })
  const familyData = {
    title: 'Worcester C44',
    slug: 'worcester-c44',
    reference: 'C44',
    manufacturer: worcesterMaker.id,
    category: categoryIds['ball-valves'],
    familyType: 'ball' as const,
    summary:
      'Cryogenic three-piece ball valve in the Worcester Series 44 range, for low-temperature gases including CO2, nitrogen, argon, oxygen and LNG.',
    description: richText([
      'The C44 is the cryogenic variant of the Worcester Series 44 three-piece ball valve. Worcester datasheet PB105 Rev 06/03 states that it is suitable for low-temperature applications, including CO2, N2, Ar, O2, LNG and other liquid gases, in stainless steel or brass, sizes 8–50 mm (¼"–2").',
      'The same datasheet describes the Series 44/459 as a three-piece reduced-bore ball valve with an anti-blowout stem, anti-static stem design and cavity-pressure-relieving seats. Confirm the current figure code, seat build and pressure/temperature rating against the latest Flowserve issue before quoting.',
    ]),
    photos: [worcester.id],
    documents: [{ label: 'Series 44/459 datasheet (PB105 Rev 06/03, includes C44)', kind: 'datasheet' as const, file: datasheet.id }],
    specs: {
      sizes: '8–50 mm (¼"–2"), as stated for the C44 variant.',
      pressureRatings:
        'Not stated as a single figure for the cryogenic build. Series 44/459 seat graphs are in PB105 Rev 06/03 and depend on the seat material and valve build.',
      temperatureRange:
        'Low-temperature / cryogenic service. PB105 says to consult Worcester Controls below −30°C for the standard build. A numerical minimum for the C44 is not printed in that datasheet.',
      materials: 'Stainless steel or brass.',
      endConnections:
        'Series 44 connectors are offered screwed NPT (ANSI B1.20.1), BSPT (ISO 7 / BS 21) and BSPP (BS 2779), plus socket weld and butt weld. Confirm the ends available on the C44 build.',
      bore: 'The Series 44/459 datasheet is titled as a reduced-bore ball valve. Balls in sizes 8–50 mm are parallel bore.',
      operation: 'Wrench operation. ISO 5211 actuator mounting; 8–25 mm valves use the Worcester two-hole pattern.',
      approvals:
        'Series pressure test to BS 6755 Part 1. The datasheet header refers to the manufacturer quality system BS EN ISO 9001. This is not a statement of PVS accreditation.',
      actuationOptions: 'The gland nut does not need to be removed to mount an actuator, which keeps the valve integrity during assembly.',
    },
    ball: {
      bodyMaterials: 'C44 variant: stainless steel or brass. The wider Series 44 materials list also includes carbon steel and other alloys.',
      ballMaterials: '316 stainless steel is the Series 44 standard ball, with a pressure-equalising hole.',
      seatMaterials: 'Virgin PTFE, filled PTFE, Fluorofill, UHMWPE, acetal, PEEK and metal seats are listed for the series. The cryogenic build must be specified.',
      stemMaterials: 'Stainless steel, with anti-static continuity between ball and body.',
      ports: 'Two-piece flow path, quarter turn. Three-way variants are separate Series 13/14 valves, not the C44.',
      fireSafe: 'The firesafe three-piece valve in this datasheet is the F44, which is a different variant from the C44.',
    },
    internalNotes:
      'Needs approval before launch: datasheet is PB105 Rev 06/03; confirm the current Flowserve C44 figure, cryogenic temperature limit, and whether PVS may describe itself as a Worcester stockist. Do not publish stock or lead-time claims.',
    _status: 'published' as const,
    meta: {
      title: 'Worcester C44 cryogenic ball valve | Process Valve Solutions',
      description:
        'Worcester C44 cryogenic three-piece ball valve, 8–50 mm, stainless steel or brass. Datasheet and quote request from Process Valve Solutions, Newbury.',
      indexable: true,
    },
  }
  const product = family.docs[0]
    ? await payload.update({ collection: 'product-families', id: family.docs[0].id, data: familyData, draft: false })
    : await payload.create({ collection: 'product-families', data: familyData, draft: false })

  async function upsertService(slug: string, data: Record<string, unknown>) {
    const found = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (found.docs[0]) return payload.update({ collection: 'services', id: found.docs[0].id, data, draft: false })
    return payload.create({ collection: 'services', data, draft: false })
  }

  const actuation = await upsertService('actuated-valve-packages', {
    title: 'Actuated valve packages',
    slug: 'actuated-valve-packages',
    summary: 'Valve, actuator and controls selected and assembled as one package.',
    relatedProducts: [product.id],
    _status: 'published',
    meta: {
      title: 'Actuated valve packages | Process Valve Solutions',
      description: 'Pneumatic and electric actuated valve packages built around the supplied valve.',
      indexable: true,
    },
    layout: [
      {
        blockType: 'textImage',
        richText: richText([
          'PVS supplies manual valves and complete actuated packages. A package can combine the valve, a pneumatic or electric actuator, and controls such as a switchbox, solenoid valve, air filter regulator or positioner.',
          'Tell us the valve size, differential pressure, fail position and control signal and we will match the package to the duty.',
        ]),
        image: plant.id,
        imagePosition: 'right',
      },
      {
        blockType: 'quoteButton',
        heading: 'Ask for a package',
        text: 'Include the valve reference if you already have one.',
        label: 'Request a quote',
        product: product.id,
      },
    ],
  })

  await upsertService('valve-modifications', {
    title: 'Valve modifications',
    slug: 'valve-modifications',
    summary: 'Steam jackets, stem extensions, locking devices and other modifications to a standard valve.',
    _status: 'published',
    meta: {
      title: 'Valve modifications | Process Valve Solutions',
      description: 'Steam jackets, stem extensions and locking kits for industrial valves.',
      indexable: true,
    },
    layout: [
      {
        blockType: 'textImage',
        richText: richText([
          'Where a catalogue valve is close to the duty but not exact, PVS can arrange modifications such as steam jackets, stem extensions and locking kits. The current website lists this work alongside the ball valve range.',
        ]),
        imagePosition: 'above',
      },
    ],
  })

  const studyFound = await payload.find({
    collection: 'case-studies',
    where: { slug: { equals: 'worcester-norbro-package' } },
    limit: 1,
    draft: true,
  })
  const studyData = {
    title: 'Worcester ball valves with Norbro actuators',
    slug: 'worcester-norbro-package',
    summary:
      'A sample from the published PVS gallery: Worcester ball valves assembled with Norbro actuators and control accessories. Customer and duty details are not included.',
    relatedProducts: [product.id],
    relatedServices: [actuation.id],
    _status: 'published' as const,
    meta: {
      title: 'Worcester and Norbro actuated package | Process Valve Solutions',
      description: 'Sample case study of Worcester ball valves fitted with Norbro actuators.',
      indexable: false,
    },
    layout: [
      {
        blockType: 'textImage',
        richText: richText([
          'This sample is taken from captions on the existing PVS gallery. It shows Worcester ball valves fitted with Norbro pneumatic actuators. Individual photographs in that gallery also show a manual override gearbox, a Westlock switchbox, a Norgren air filter regulator and Asco solenoid valves.',
          'Replace this page with an approved project before launch. No customer name, site or performance claim is stated here.',
        ]),
        image: plant.id,
        imagePosition: 'right',
      },
      {
        blockType: 'technicalTable',
        heading: 'What the gallery shows',
        rows: [
          { label: 'Valve', value: 'Worcester ball valve' },
          { label: 'Actuator', value: 'Norbro pneumatic actuator' },
          { label: 'Accessories shown', value: 'Manual override gearbox, Westlock switchbox, Norgren air filter regulator, Asco solenoid valve' },
        ],
      },
      {
        blockType: 'relatedProducts',
        heading: 'Related product',
        products: [product.id],
      },
    ],
  }
  if (studyFound.docs[0]) {
    await payload.update({ collection: 'case-studies', id: studyFound.docs[0].id, data: studyData, draft: false })
  } else {
    await payload.create({ collection: 'case-studies', data: studyData, draft: false })
  }

  await payload.update({
    collection: 'product-categories',
    id: categoryIds['ball-valves'],
    data: { relatedServices: [actuation.id] },
    draft: false,
  })

  async function upsertPage(slug: string, data: Record<string, unknown>) {
    const found = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, draft: true })
    if (found.docs[0]) return payload.update({ collection: 'pages', id: found.docs[0].id, data, draft: false })
    return payload.create({ collection: 'pages', data, draft: false })
  }

  await upsertPage('about', {
    title: 'About',
    slug: 'about',
    _status: 'published',
    hero: { type: 'none' },
    meta: {
      title: 'About Process Valve Solutions',
      description: 'Process Valve Solutions Ltd supplies industrial valves and actuation from Newbury, Berkshire.',
      indexable: true,
    },
    layout: [
      {
        blockType: 'textImage',
        image: logo.id,
        imagePosition: 'right',
        richText: richText([
          'Process Valve Solutions Ltd is based at Unit 9, The Galloway Centre, Newbury. The company supplies ball, butterfly, gate, globe, check and diaphragm valves, together with pneumatic and electric actuators, switchboxes and positioners.',
          'Published sectors include air and water treatment, tobacco, petrochemical, pharmaceutical and food. If a catalogue valve does not match the specification, the company can arrange for an item to be modified or built for the duty.',
        ]),
      },
    ],
  })

  await upsertPage('contact', {
    title: 'Contact',
    slug: 'contact',
    _status: 'published',
    hero: { type: 'none' },
    meta: {
      title: 'Contact Process Valve Solutions',
      description: 'Telephone, email and address for Process Valve Solutions Ltd in Newbury.',
      indexable: true,
    },
    layout: [
      {
        blockType: 'quoteButton',
        heading: 'Send an enquiry',
        text: 'Use the quote form to describe the duty and attach a drawing or nameplate photograph.',
        label: 'Request a quote',
      },
    ],
  })

  for (const item of legacyRedirects) {
    if (item.source.includes(':')) continue
    const existing = await payload.find({ collection: 'redirects', where: { from: { equals: item.source } }, limit: 1 })
    if (existing.docs[0]) continue
    await payload.create({
      collection: 'redirects',
      data: { from: item.source, to: { type: 'custom', url: item.destination } },
    })
  }

  payload.logger.info('PVS seed complete')
  process.exit(0)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
