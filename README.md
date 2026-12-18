# Bedanie G. Bulty - Portfolio and Studio

A research portfolio with light/dark themes, interactive scientific illustrations, a full career timeline, image-free project cards, and a private content editor at `/admin`.

## Local development

Requires Node.js 20.9 or newer.

1. Install packages with `npm install`.
2. Set the server environment values in `.env.local`, using `.env.example` as a guide.
3. Start with `npm run dev`.
4. Open http://localhost:3000. The editor is at http://localhost:3000/admin.

The configured admin username and password are read only on the server. They are never included in public JavaScript. The local environment file is ignored by Git.

## Editing without code

Sign in to Portfolio studio, then use the named sections in the sidebar.

- **Profile and contact:** name, title, location, emails, professional links, and CV download.
- **Page wording:** all public headings, paragraphs, button wording, figure labels, and supporting text. Filter by section or search for a phrase.
- **Selected work:** add, remove, reorder, and edit projects, including their detail pages.
- **Experience:** maintain the complete career timeline and its contributions.
- **Expertise, Research, Education, Credentials:** maintain the corresponding cards and lists.
- **Sections and order:** hide or reorder homepage sections. Add new sections for awards, collaborations, news, services, or other content.
- **Navigation:** edit the desktop links and additional mobile links.
- **Research visuals:** edit model names, figure notation, workflow stages, and explanations.
- **Appearance:** change accent colors, heading style, supporting text size, default theme, header/footer visibility, website title, and search description.

Use **Preview changes** to view an unpublished homepage. Use **Publish changes** to make edits visible to visitors. New project pages work immediately without rebuilding.

Unpublished drafts are kept in session storage for recovery in the same browser tab. Published versions are kept in PostgreSQL. A version check prevents one editing tab from silently overwriting another. The Overview page can download and restore portfolio backups.

CV uploads support PDF and DOCX documents up to 4 MB. Uploading replaces the CV immediately; other edits still require publishing. The downloadable document is served from `/cv`.

## Database

Set `DATABASE_URL` to the Neon PostgreSQL connection string. The app creates its own `bedanie_portfolio` schema with content, publishing history, CV assets, and login-attempt tables. It does not alter other application tables.

Set `PORTFOLIO_DB_SCHEMA` only if another namespace is needed. The test suite uses `bedanie_portfolio_e2e` to avoid changing the live portfolio.

The current resume content and all original wording are stored in `src/lib/content-defaults.json`. These seed a new database. Later edits are read from PostgreSQL and rendered dynamically.

Without a database, local development can save content in the ignored `.data` directory. Vercel requires PostgreSQL for durable publishing and CV uploads.

## Vercel

Import the repository as a Next.js project. Add these **server-only** environment variables to Production and Preview:

- `DATABASE_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET` (a random value with at least 32 characters)

Set `NEXT_PUBLIC_SITE_URL` to the final public origin for canonical links and the sitemap. Vercel's production project URL is used when no custom origin is set.

Redeploy after changing environment variables. After deployment, ordinary portfolio changes are published from `/admin` without another deployment.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e -- --workers=1
```

Browser tests use a separate production server on port 3100 and a separate database schema. Run with one worker because admin publishing tests temporarily change the test content. They restore it afterward.

Tests cover authentication, rejected unauthorized writes, cross-origin protection, validation, version conflicts, database publishing, new project routes, unpublished previews, the nontechnical editor, CV uploads, responsive layouts, themes, accessibility, and research animation controls.

Screenshots and traces are stored in ignored `artifacts/` and `test-results/` folders.

## Code map

- `src/lib/content-defaults.json`: initial public content and editable wording.
- `src/lib/portfolio-schema.ts`: content validation and shared types.
- `src/lib/portfolio-store.ts`: PostgreSQL persistence, publishing history, and CV storage.
- `src/lib/admin-auth.ts`: signed server sessions and login checks.
- `src/components/portfolio-home.tsx`: editable homepage sections.
- `src/components/portfolio-provider.tsx`: public content, wording, and appearance.
- `src/components/admin/`: login, editor, and unpublished preview.
- `src/app/api/admin/`: protected login, publishing, logout, and upload routes.
- `src/app/globals.css`: portfolio design.
- `src/app/admin/admin.css`: editor design.

## Portrait asset

The hero uses public/images/bedanie-portrait-slate.png, a transparent PNG derived from public/images/bedanie-portrait.png and the supplied public/images/front.jpg. Both earlier assets are preserved. Next.js serves responsive optimized versions; a restrained CSS halo and fine outline adapt to both themes.

The current portrait was edited with the built-in image tool in identity-preserve mode. Prompt: Change only the checked shirt to a solid muted slate-blue collared shirt (approximately #38546b) with natural matte cotton texture, folds, buttons, and the same fit. Gently reduce exposure and highlights by about 10 percent. Preserve the exact identity, facial features, expression, hair, beard, pose, shoulder crop, square composition, natural skin tones, and photographic realism. Preserve true alpha transparency with natural hair edges. Add no background, props, jacket, tie, outline, glow, or shadow.

Hero captions are editable in Admin > Page wording > Hero. The portrait's alt text follows the editable profile name.

## Content notes

The portfolio is based on the supplied resume. LinkedIn could not be read directly; the profile link is included. Project stories describe documented methods and contributions without invented performance figures. Publication summaries do not invent bibliographic details.

The DAPS date column ends in May 2026 while its description says Present. The initial content follows the date column. This can be corrected in the editor.

The initial public CV omits third-party reference contacts. The original `Resume.docx` is ignored by Git. To regenerate the initial public copy, run `python scripts/prepare-cv.py` with Python and lxml installed.

Scientific illustrations are conceptual and do not depict actual research results. Project cards and detail pages do not require photographs.
