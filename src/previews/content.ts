/**
 * Shared catalogue content for design previews.
 * Kept static so each direction can be compared fairly without CMS edits.
 * EX1936 and Warren Morrison are intentionally omitted.
 */

export const company = {
  legalName: 'Process Valve Solutions Ltd',
  phone: '+44 (0) 1635 528942',
  phoneHref: '+441635528942',
  email: 'sales@pvs-valves.co.uk',
  address: 'Unit 9, The Galloway Centre, Express Way, Newbury, Berkshire RG14 5TL',
}

export const headline = 'Industrial Valves & Actuation'

export const intro =
  'Process Valve Solutions Ltd supplies industrial valves, actuated valve packages and controls from Newbury, Berkshire. Browse the catalogue, review technical documents and send a quote enquiry with your duty and drawings.'

export const primaryCategories = [
  {
    slug: 'ball-valves',
    title: 'Ball Valves',
    summary: 'Three-piece and flanged ball valves, including multi-port, cryogenic, V-port and tank-bottom designs.',
    image: '/brand/worcester.png',
    imageAlt: 'Worcester ball valve',
  },
  {
    slug: 'butterfly-valves',
    title: 'Butterfly Valves',
    summary: 'Concentric rubber-seated, high-performance double-offset and triple-offset butterfly valves.',
    placeholder: 'Photo placeholder: wafer butterfly valve on a workshop bench',
  },
  {
    slug: 'gate-globe-and-check',
    title: 'Gate, Globe & Check Valves',
    summary: 'API designs in carbon steel, stainless steel and alloy steel, with screwed or flanged ends.',
    placeholder: 'Photo placeholder: flanged gate and globe valves',
  },
  {
    slug: 'actuators',
    title: 'Actuators',
    summary: 'Pneumatic, hydraulic and electric actuators for quarter-turn and multi-turn valves.',
    placeholder: 'Photo placeholder: pneumatic actuator on a ball valve',
  },
  {
    slug: 'controls',
    title: 'Controls',
    summary: 'Switchboxes, solenoid valves, air filter regulators and positioners for actuated packages.',
    placeholder: 'Photo placeholder: switchbox and solenoid assembly',
  },
] as const

export const specialistCategories = [
  {
    slug: 'diaphragm-valves',
    title: 'Diaphragm Valves',
    summary: 'Weir and straight-through diaphragm valves for duties where the mechanism stays out of the process.',
  },
  {
    slug: 'lined-valves',
    title: 'Lined Valves',
    summary: 'Ball, butterfly, diaphragm and check valves with fluoropolymer lining for corrosive duties.',
  },
  {
    slug: 'relief-and-reducing-valves',
    title: 'Relief & Reducing Valves',
    summary: 'Pressure relief and pressure reducing valves sized for the application.',
  },
  {
    slug: 'steam-equipment',
    title: 'Steam Equipment',
    summary: 'Control valves, steam traps, globe valves and check valves for steam duties.',
  },
] as const

export const services = [
  {
    slug: 'actuated-valve-packages',
    title: 'Actuated valve packages',
    summary: 'Valves assembled with actuators, mounting kits and controls, ready for site installation.',
    placeholder: 'Photo placeholder: Worcester ball valve with Norbro actuator package',
  },
  {
    slug: 'valve-modifications',
    title: 'Valve modifications',
    summary: 'End connection changes, stem extensions, mounting kits and other workshop modifications.',
    placeholder: 'Photo placeholder: valve on a workshop bench during modification',
  },
] as const

export const caseStudy = {
  slug: 'worcester-norbro-package',
  title: 'Worcester ball valves with Norbro actuators',
  summary:
    'Actuated ball valve packages assembled for industrial process duties, combining Worcester valves with Norbro actuators and accessories.',
  image: '/brand/worcester.png',
  imageAlt: 'Worcester ball valve used in an actuated package example',
}

export const product = {
  title: 'Worcester C44',
  reference: 'C44',
  manufacturer: 'Worcester',
  categoryTitle: 'Ball Valves',
  categorySlug: 'ball-valves',
  summary:
    'Cryogenic three-piece ball valve in the Worcester Series 44 range, for low-temperature gases including CO2, nitrogen, argon, oxygen and LNG.',
  description: [
    'The C44 is the cryogenic variant of the Worcester Series 44 three-piece ball valve. Worcester datasheet PB105 Rev 06/03 states that it is suitable for low-temperature applications, including CO2, N2, Ar, O2, LNG and other liquid gases, in stainless steel or brass, sizes 8–50 mm (¼"–2").',
    'The same datasheet describes the Series 44/459 as a three-piece reduced-bore ball valve with an anti-blowout stem, anti-static stem design and cavity-pressure-relieving seats. Confirm the current figure code, seat build and pressure/temperature rating against the latest Flowserve issue before quoting.',
  ],
  image: '/brand/worcester.png',
  imageAlt: 'Worcester Controls ball valve',
  datasheetHref: '/brand/worcester-44-459.pdf',
  datasheetLabel: 'Series 44/459 datasheet (PB105 Rev 06/03, includes C44)',
  quoteHref: '/quote?product=Worcester+C44&reference=C44',
  specs: [
    { label: 'Sizes', value: '8–50 mm (¼"–2"), as stated for the C44 variant.' },
    {
      label: 'Pressure ratings',
      value:
        'Not stated as a single figure for the cryogenic build. Series 44/459 seat graphs are in PB105 Rev 06/03 and depend on the seat material and valve build.',
    },
    {
      label: 'Temperature range',
      value:
        'Low-temperature / cryogenic service. PB105 says to consult Worcester Controls below −30°C for the standard build. A numerical minimum for the C44 is not printed in that datasheet.',
    },
    { label: 'Materials', value: 'Stainless steel or brass.' },
    {
      label: 'End connections',
      value:
        'Series 44 connectors are offered screwed NPT, BSPT and BSPP, plus socket weld and butt weld. Confirm the ends available on the C44 build.',
    },
    { label: 'Bore', value: 'Reduced-bore ball valve. Balls in sizes 8–50 mm are parallel bore.' },
    {
      label: 'Operation',
      value: 'Wrench operation. ISO 5211 actuator mounting; 8–25 mm valves use the Worcester two-hole pattern.',
    },
    {
      label: 'Approvals and standards',
      value:
        'Series pressure test to BS 6755 Part 1. The datasheet header refers to the manufacturer quality system BS EN ISO 9001. This is not a statement of PVS accreditation.',
    },
    {
      label: 'Actuation options',
      value: 'The gland nut does not need to be removed to mount an actuator, which keeps the valve integrity during assembly.',
    },
  ],
  ballSpecs: [
    { label: 'Body and connector materials', value: 'C44 variant: stainless steel or brass.' },
    { label: 'Ball materials', value: '316 stainless steel is the Series 44 standard ball, with a pressure-equalising hole.' },
    {
      label: 'Seat materials',
      value:
        'Virgin PTFE, filled PTFE, Fluorofill, UHMWPE, acetal, PEEK and metal seats are listed for the series. The cryogenic build must be specified.',
    },
    { label: 'Stem materials', value: 'Stainless steel, with anti-static continuity between ball and body.' },
    { label: 'Ports', value: 'Two-piece flow path, quarter turn.' },
  ],
  relatedServices: services,
  relatedCaseStudy: caseStudy,
}

export const directions = [
  {
    id: 'a',
    name: 'Engineering Catalogue',
    summary: 'White, charcoal and PVS blue with product photography, category browsing and model search first.',
    home: '/preview/a',
    product: '/preview/a/worcester-c44',
  },
  {
    id: 'b',
    name: 'Industrial Photography',
    summary: 'Dark graphite, full-bleed valve photography, bold type and stronger visual weight for packages and past work.',
    home: '/preview/b',
    product: '/preview/b/worcester-c44',
  },
  {
    id: 'c',
    name: 'Project Portfolio',
    summary: 'Light editorial layout with generous photography, an early project example and clear product overview sections.',
    home: '/preview/c',
    product: '/preview/c/worcester-c44',
  },
] as const
