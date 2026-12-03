# Process Valve Solutions website

Local site: http://localhost:3000  
Admin: http://localhost:3000/admin

This is the official Payload website starter (Next.js and PostgreSQL), with a bespoke public site for Process Valve Solutions Ltd. The live website stays where it is until you approve a domain switch.

## What is installed on this PC

- Node.js **22.23.5** for this project. The copy already on the PC was 22.15.0, which is older than Payload 3.94. A supported copy is at `C:\Users\james\AppData\Local\pvs-dev\node-v22.23.5-win-x64`. The project pins this in `package.json` (`engines.node`) and `.nvmrc`.
- PostgreSQL **17** as a Windows service (`postgresql-x64-17`), data directory under `C:\Program Files\PostgreSQL\17\data`. Database name: `pvs`.
- Uploaded photographs and PDFs are stored in `public/media` and stay on disk between restarts.

If you open a new terminal, put the supported Node version first:

```powershell
$env:PATH = "C:\Users\james\AppData\Local\pvs-dev\node-v22.23.5-win-x64;" + $env:PATH
node -v
```

## Start the site

```powershell
cd "C:\Users\james\OneDrive\Desktop\PVS Website 2027"
copy .env.example .env   # only the first time; then fill in the values
npm run seed             # loads the sample catalogue. Safe to run again.
npm run dev
```

Sign in at http://localhost:3000/admin with the email and password in `.env` (`SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`).

## Where to edit the design later

Routine content is edited in the admin. To change the shared design of a whole page type, edit the file named here:

| Page type | Layout file |
| --- | --- |
| Every product family | `src/components/catalogue/ProductFamilyView.tsx` |
| Text, galleries, tables, downloads, related products, quote buttons | `src/blocks/editorial/Component.tsx` |
| Homepage | `src/app/(frontend)/page.tsx` |
| Category page | `src/app/(frontend)/products/[category]/page.tsx` |
| Header, footer and overall styling | `src/components/site/Chrome.tsx` and `src/app/(frontend)/globals.css` |

## Quote enquiries

The form stores each enquiry under **Enquiries**. A drawing or nameplate photograph is saved in Media and linked to the enquiry.

Email is sent only when `SMTP_HOST` and `QUOTE_TO` are set. Those values are blank locally, so a test submission is stored in the admin and is not emailed. Confirm delivery on staging with the real mailbox before launch. No paid email service is included.

## Search engines

`NEXT_PUBLIC_INDEXABLE` is `false` in `.env`. The public site sends `noindex` and `robots.txt` disallows the whole site. Drafts are not included in the public catalogue or the sitemap. Set `NEXT_PUBLIC_INDEXABLE=true` only on the live server, after the launch check.

`npm run launch-check` (with the site running) requests the homepage, the ball valve category, the Worcester C44 page, the sitemap, robots.txt and an old address that should redirect.

## Moving this PC's content to a host

See the deployment section below. Do not point processvalvesolutions.co.uk at the new site until you have checked staging.

The apex certificate on the current website was expired when this project was started. `www.processvalvesolutions.co.uk` still responded. Keep the existing site online until the new one is accepted.

## Claims that need your approval

These appear on the current website and are **not** stated as facts on the new site:

- UKAS / ISO accreditation (the older About page spells it “acredditation” and does not name the standard).
- “Long-term relationship with all major valve manufacturers.”
- “All British Standards marks of approval.”
- “50 years of experience” and “leading suppliers”.
- Sirca described as available exclusively through PVS in the UK.
- Worcester EC1935 described as an official UK stockist relationship.
- Stock holding and same-day or fast-track delivery.
- The live ball valve list includes a page titled “test”. It has not been migrated.

The Worcester C44 page uses Flowserve/Worcester datasheet PB105 Rev 06/03, which is the file linked from the current site. That issue calls C44 the cryogenic Series 44 variant (stainless steel or brass, 8–50 mm). It does not give a single cryogenic temperature or pressure figure. Confirm the current figure code before the page is used for quotations. The sample case study is taken from gallery captions and is marked noindex until you replace it with an approved project.

The initial URL map is in `docs/url-migration.md`. Old addresses in `src/redirects/legacy.ts` are permanent redirects. Further redirects are added under **Redirects** in the admin.

## Deploying later

Use a host that runs Node.js 22.23.5 or another version allowed by `package.json` `engines`, plus PostgreSQL. No paid Payload service is required.

1. Create an empty production database and a separate staging database.
2. On this PC, with PostgreSQL's `bin` folder on the path:

```powershell
$env:PGPASSWORD = "<local postgres password>"
& "C:\Program Files\PostgreSQL\17\bin\pg_dump.exe" -U postgres -h 127.0.0.1 -d pvs -Fc -f pvs.dump
```

3. Restore on the server with `pg_restore`. Products, pages, SEO fields and enquiry records are in that dump.
4. Copy the `public/media` folder to the same path on the server. That folder holds the photographs and PDFs. It is not inside the database.
5. Set the production environment from `.env.example`: a new `PAYLOAD_SECRET`, `DATABASE_URL`, `NEXT_PUBLIC_SERVER_URL` (https, no trailing slash), `PREVIEW_SECRET`, SMTP values and `NEXT_PUBLIC_INDEXABLE=false` on staging.
6. `npm ci`, then `npm run build`, then `npm start`. Put the process behind HTTPS. Do not expose PostgreSQL to the internet.
7. Take a database dump and a copy of `public/media` before each content import. Keep those backups off the website server.

### Staging checklist

- Restored database opens in the admin and the Worcester C44 page matches this PC.
- `public/media` files open, including the C44 datasheet.
- HTTPS certificate is valid on the staging hostname.
- Submit a quote with a photograph and confirm it arrives at `QUOTE_TO`.
- `NEXT_PUBLIC_INDEXABLE` is still false. `robots.txt` disallows the site and pages send `noindex`.
- Run `npm run launch-check` against the staging URL (`NEXT_PUBLIC_SERVER_URL`).
- Check canonical URLs, the sitemap (it is empty until the site is indexable), redirects from the old paths, and a few internal links.
- Leave processvalvesolutions.co.uk pointing at the current site until you accept the new one. The domain change is a DNS step after that, not part of this project.
