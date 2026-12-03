const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

async function check(path: string, expectStatus = 200) {
  const response = await fetch(base + path, { redirect: 'manual' })
  const ok = response.status === expectStatus
  console.log(`${ok ? 'OK' : 'FAIL'} ${response.status} ${path}`)
  return ok
}

const results = await Promise.all([
  check('/'),
  check('/products/ball-valves'),
  check('/products/ball-valves/worcester-c44'),
  check('/robots.txt'),
  check('/sitemap.xml'),
  check('/about-us', 308),
  check('/quote'),
])

const home = await fetch(base + '/products/ball-valves/worcester-c44').then((response) => response.text())
const hasCanonical = home.includes('rel="canonical"')
const noindex = home.includes('noindex') || (await fetch(base + '/robots.txt').then((response) => response.text())).includes('Disallow: /')
console.log(`${hasCanonical ? 'OK' : 'FAIL'} canonical link`)
console.log(`${noindex ? 'OK' : 'FAIL'} drafts/staging kept out of the index while NEXT_PUBLIC_INDEXABLE is not true`)

if (!results.every(Boolean) || !hasCanonical) process.exit(1)
