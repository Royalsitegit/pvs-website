# URL migration map

Canonical local paths are below. On the live site these will use `https://processvalvesolutions.co.uk`.

Old addresses redirect with HTTP 308 (a permanent redirect) from `src/redirects/legacy.ts`. The same exact paths are also stored in the admin **Redirects** collection so they can be edited later. Wildcard rules stay in code because the admin field stores one exact path.

Manufacturer pages on the current site list a whole brand, not one series. Those addresses go to the matching category until each series has its own product family page. The Worcester C44 page is new: the current site does not have a URL that is only the C44.

| Current address | New address | Note |
| --- | --- | --- |
| `/` | `/` | Kept |
| `/about-us` | `/about` | |
| `/contact` and `/contact-us` | `/contact` | |
| `/search` | `/search` | |
| `/gallery` | `/case-studies` | Gallery captions become case studies you approve |
| `/product-categories` | `/products` | |
| `/product-categories/ball-valves` and brand pages under it | `/products/ball-valves` | Worcester, Mars, Starline, Pekos, EC1935, and the “test” page |
| `/product-categories/butterfly-valves` and brand pages | `/products/butterfly-valves` | EBRO, Sirca, Socla |
| `/product-categories/gate-globe-check` and brand pages | `/products/gate-globe-and-check` | Gestra, Abacus, NAF, Vogt, Edwards |
| `/product-categories/actuators` and brand pages | `/products/actuators` | Flowbus, Norbro, Kinetrol, Auma, Rotork, Bernard |
| `/product-categories/controls` and brand pages | `/products/controls` | Switchboxes, solenoids, positioners. The old “westock” spelling is included |
| `/product-categories/relief-valves` | `/products/relief-and-reducing-valves` | Leser, Broady, Bailey Birkett |
| `/product-categories/lined-valves` | `/products/lined-valves` | |
| `/product-categories/steam-equipment` | `/products/steam-equipment` | |
| `/tech-info/valves/ball-valves/…` | `/products/ball-valves` | Older Joomla addresses, including `/tech-info/valves/ball-valves/worcester` |
| `/tech-info/valves/butterfly-valves/…` | `/products/butterfly-valves` | |
| `/tech-info/valves/gate-globe-and-check/…` | `/products/gate-globe-and-check` | |
| `/tech-info/valves/diaphragm-valves/…` | `/products/diaphragm-valves` | Saunders, Gemu, Warren Morrison |
| `/tech-info/actuators/…` | `/products/actuators` | |
| `/tech-info/switchboxes/…` and `/tech-info/solenoids/…` | `/products/controls` | |
| `/tech-info/worcester-ec1935-foodsafe` | `/products/ball-valves` | |
| `/sitemap` | `/sitemap.xml` | |
| Datasheet files such as `/Downloads/A44.pdf` and `/assets/PDFs/A44.pdf` | Media library URL on the product page | Re-host each file in Media, then add a redirect. The C44 page already carries PB105. |

Separate pages are worth adding when a series has its own datasheet, size range or enquiry reference. C44 is one of those. The F44, Series 459, AW44 and the other names on the Worcester page should each get a product family when you are ready, and the old Worcester URL can then stay on the ball valve category as the index of those families.

Do not publish a separate page for the live “test” ball valve entry.
