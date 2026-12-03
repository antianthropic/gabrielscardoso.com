# gabrielscardoso.com

Modern personal portfolio built with Nuxt 4, replacing the legacy Laravel/Livewire/Filament site.

## Stack

- **Nuxt 4** with SSR on Vercel
- **Nuxt Content v3** — Git-based CMS with per-locale collections
- **Nuxt Studio** — visual admin panel at `/_studio`
- **Nuxt UI v4** + Tailwind CSS 4 — dark, editorial design system (Newsreader, Inter and IBM Plex
  Mono, self-hosted at build time by `@nuxt/fonts`)
- **@nuxtjs/i18n** — English (default) and Portuguese (`/pt`)
- **Resend** — contact form email delivery
- **Vitest + Playwright** — unit, component, runtime, and e2e tests

## Pages

| Route               | Description                                                            |
| ------------------- | ---------------------------------------------------------------------- |
| `/`                 | Home — statement, stats, disciplines, selected work, latest writing    |
| `/about`            | Biography, principles, stack tiers, trajectory, education              |
| `/projects`         | "Work": selected case studies, then the full archive                   |
| `/projects/[slug]`  | Case study — summary, role, period, stack, body with table of contents |
| `/blog`             | "Writing": posts with reading time, filterable by `?category=`         |
| `/blog/[slug]`      | Post — table of contents, related posts, `BlogPosting` structured data |
| `/lab`              | Experiments and prototypes; an honest empty state until the first one  |
| `/lab/[slug]`       | Lab note                                                               |
| `/now`, `/uses`     | Single Markdown pages; 404 (and hidden from navigation) until written  |
| `/contact`          | Contact form + social links                                            |
| `/cv`               | Curriculum vitae, rendered from Markdown                               |
| `/cv.pdf`           | The same CV, typeset as a PDF on the server                            |
| `/resume`           | 301 redirect to `/cv`                                                  |
| `/cover-letter`     | Cover letter, rendered from Markdown                                   |
| `/cover-letter.pdf` | The same cover letter, typeset as a PDF on the server                  |
| `/feed.xml`         | RSS 2.0 feed of the blog (advertised in every page's `<head>`)         |
| `/atom.xml`         | Atom 1.0 feed of the blog                                              |
| `/_studio`          | Nuxt Studio admin (production, requires GitHub OAuth)                  |

All routes are available in Portuguese under `/pt/*`.

## Make It Yours

The project is white-label: no personal data is hardcoded in components. To rebrand it you only touch three places.

**1. [`shared/site.config.ts`](shared/site.config.ts)** — every identity value lives here:

| Field                           | What it controls                                                  |
| ------------------------------- | ----------------------------------------------------------------- |
| `name`, `shortName`, `nickname` | Footer/SEO name, header brand, informal name                      |
| `tagline`, `motto`              | Eyebrow above the hero statement, closing line of the footer      |
| `jobTitle`, `knowsAbout`        | schema.org `Person` structured data                               |
| `description`, `url`            | Default SEO metadata, feed description and canonical URL          |
| `avatar.gravatarHash`           | Hero and about-page avatar                                        |
| `repository`                    | Header source link and Nuxt Studio commit target                  |
| `socials[]`                     | Footer icons, and contact page buttons when `featured: true`      |
| `documents[]`                   | CV / cover letter entries in the navigation menu and contact page |
| `donations[]`                   | Support modal entries — leave the array empty to hide the button  |

Each `documents[]` entry points either at a page of this site (`to: '/cv'`) or at an external file
(`href: 'https://…'`, opened in a new tab with an external-link icon).

**2. `content/{en,pt}/`** — localised copy: `profile.yml` (statement, headline, location, biography, disciplines, principles) plus your `projects/`, `blog/`, `lab/`, `skills/`, `experiences/`, `education/` and `volunteering/` entries, and the optional `now/index.md` and `uses/index.md`.

**3. `i18n/locales/{en,pt}.json`** — interface strings, including `site.role` (job title in the footer) and the whole `support.*` block used by the donation modal.

Then set your environment variables (see below) and update `package.json` `name`.

## Getting Started

Requires **Node.js 24.19+** (see `.nvmrc`). With [nvm](https://github.com/nvm-sh/nvm): `nvm use`.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See [`.env.example`](.env.example) for all required variables:

| Variable                      | Description                                             |
| ----------------------------- | ------------------------------------------------------- |
| `NUXT_RESEND_API_KEY`         | Resend API key for contact form                         |
| `NUXT_CONTACT_EMAIL`          | Destination email for contact submissions               |
| `NUXT_CONTACT_FROM_EMAIL`     | Sender address; must belong to a Resend-verified domain |
| `STUDIO_GITHUB_CLIENT_ID`     | GitHub OAuth app client ID for Nuxt Studio              |
| `STUDIO_GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret                          |
| `NUXT_PUBLIC_SITE_URL`        | Overrides `url` from `shared/site.config.ts`            |

## Content

Content lives in `content/{en,pt}/` as Markdown and YAML files. Collections are defined in [`content.config.ts`](content.config.ts) with Zod schemas.

`profile.yml` holds only localised copy — the hero `statement`, the `headline` under it, `location`, `biography`, the three `disciplines` shown under "What I build" and the `principles` on the about page. Names, links, avatar and donation addresses come from `shared/site.config.ts` so they are never duplicated across locales.

A few conventions worth knowing:

- **Skills are tiers, not categories.** Each file in `skills/` is one tier (primary expertise, production experience, currently exploring) with an `order` and plain-text `items`. Keep the primary tier short.
- **Projects are case studies.** `summary`, `role` and `stack` feed the cards; the Markdown body is the case study, and each `##` heading becomes a table-of-contents entry. `featured: true` plus `order` puts a project under "Selected work" — keep it to about five.
- **Posts have a `category`** (`engineering`, `architecture`, `blockchain`, `essays`, `notes`) that drives the filter and the related posts. Reading time is computed from the body.
- **Optional sections hide themselves.** The lab link appears once `lab/` has an entry; `/now` and `/uses` appear once their `index.md` exists. Page files are always discovered by the sitemap, though, so a fork that leaves a section empty should list its paths under `sitemap.exclude` in `nuxt.config.ts` (e.g. `['/now', '/pt/now']`) to keep a 404 out of the sitemap.

Each entry should exist under both `content/en/` and `content/pt/` using the **same filename**; when a Portuguese file is missing, the English one is served as a fallback. For page collections the filename becomes the URL, so `content/en/blog/hello.md` is served at `/blog/hello`.

### Templates

Every folder ships an annotated `_example` file documenting each field, its format and the accepted enum values:

| Collection      | Template       | Notes                            |
| --------------- | -------------- | -------------------------------- |
| `blog/`         | `_example.md`  | `category` is an enum            |
| `projects/`     | `_example.md`  | Case study structure in the body |
| `lab/`          | `_example.md`  | `status` is an enum              |
| `now/`, `uses/` | `_example.md`  | Copy to `index.md` to publish    |
| `experiences/`  | `_example.yml` | `employmentType` is an enum      |
| `education/`    | `_example.yml` |                                  |
| `skills/`       | `_example.yml` | One tier per file, plain text    |
| `volunteering/` | `_example.yml` | `cause` is an enum               |

Copy a template, rename it and fill it in. Files prefixed with `_` are excluded from indexing in [`content.config.ts`](content.config.ts), so the templates never appear on the site.

Two gotchas worth repeating: **quote every date** (`'2025-01'`), otherwise YAML parses it into a `Date` and schema validation fails; and **delete `endDate`** entirely for anything ongoing so the UI renders "Present" instead.

### Curriculum vitae and cover letter

Both documents are Markdown like everything else:

| Document     | Source                                  | Page / PDF                           |
| ------------ | --------------------------------------- | ------------------------------------ |
| CV           | `content/{en,pt}/cv/index.md`           | `/cv`, `/cv.pdf`                     |
| Cover letter | `content/{en,pt}/cover-letter/index.md` | `/cover-letter`, `/cover-letter.pdf` |

The front matter (`title`, `description`, `updatedAt`) exists only to render the page — the body _is_
the document, so editing that file is editing the document, including through Nuxt Studio. Both pages
share [`SiteDocumentView`](app/components/SiteDocumentView.vue) and the same three actions. The page is
not the Markdown rendered as prose: [`shared/document-model.ts`](shared/document-model.ts) reads the
same blocks the PDF uses (name, headline, contact line, sections, entries) and the components set them
in the site's editorial style — a numbered two-column CV, a serif letter. Keep the structure the
parsers expect (`#` name, bold headline, contact and link lines, `##` sections, `###` entries with an
italic date, `**Stack:**` details) and both the page and the PDF follow along:

| Action            | How it works                                                                          |
| ----------------- | ------------------------------------------------------------------------------------- |
| Download PDF      | Links to the matching `*.pdf` route, typeset on the server (see below)                |
| Download Markdown | Serves the raw source, which @nuxt/content keeps in `rawbody`, minus the front matter |
| Share link        | Native share sheet when the browser has one, otherwise copies the canonical URL       |

#### The PDF

Document PDFs are laid out page by page in
[`server/utils/document-pdf.ts`](server/utils/document-pdf.ts) with `pdf-lib`, from the same Markdown
the page renders. **The browser's print dialog is deliberately not involved:** every engine
paginates and scales print stylesheets differently and stamps its own header, footer and page numbers
on the result, so "save as PDF" produced a different — and longer — document for every visitor.

How it works: [`shared/document-blocks.ts`](shared/document-blocks.ts) flattens the Markdown tree
into blocks (title, section, entry, date, bullet, detail), and the renderer typesets those with the
14 fonts every PDF viewer ships, so nothing has to be embedded. Dates are set on the same line as the
role they belong to, headings are kept with the content under them, and links stay clickable.

If the last page ends up nearly empty, the document is typeset again slightly tighter — leading and
block spacing only, never font sizes — until it stops spilling. That keeps a CV at two full pages in
both languages instead of trailing three lines onto a third, and it absorbs content edits on its own.
An e2e test asserts the page count, so the sprawl cannot come back unnoticed.

**Local editing:** Nuxt Studio shows a floating edit button in dev mode.

**Production editing:** Configure GitHub OAuth and visit `/_studio` on the deployed site. Changes commit directly to the repository.

## Testing

```bash
npm run test:unit        # Pure unit tests
npm run test:nuxt        # Component tests (browser)
npm run test -- --project runtime  # Server/API runtime tests
npm run test:e2e         # Playwright e2e + accessibility
npm run test:coverage    # All tests with coverage
```

The e2e suite also asserts that every internal link on the main pages resolves, checking it against the
sitemap rather than crawling page by page. Production keeps nuxt-security's rate limit (150 requests per
IP every five minutes); CI lifts it for its preview server only, with
`NUXT_SECURITY_RATE_LIMITER_TOKENS_PER_INTERVAL`. Do the same when pointing the suite at a local build:

```bash
npm run build
NUXT_SECURITY_RATE_LIMITER_TOKENS_PER_INTERVAL=100000 PORT=3100 node .output/server/index.mjs &
NUXT_E2E_HOST=http://localhost:3100 npm run test:e2e
```

## Deployment

Push to `main` on GitHub. Vercel handles SSR deployment automatically.

Set environment variables in the Vercel dashboard before going live.

## License

Private — personal portfolio site.
