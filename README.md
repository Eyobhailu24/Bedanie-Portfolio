# Bedanie G. Bulty — Portfolio

A custom academic and consulting portfolio built with Next.js, TypeScript, Tailwind CSS, Radix-based shadcn/ui components, Motion, and Lucide icons.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production and verification

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

For the end-to-end suite:

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

The tests cover project filtering, career filters and accordion details, research tabs, clipboard copying, CV delivery, all six project routes, missing pages, mobile navigation, responsive overflow, and automated WCAG accessibility checks. Screenshot artifacts are generated locally under `artifacts/` and excluded from Git. Automated accessibility checks supplement manual review; they are not a full accessibility certification.

## Content and structure

- `src/lib/content.ts` — profile, skills, career history, projects, education, credentials, and research summaries.
- `src/app/page.tsx` — homepage composition.
- `src/app/work/[slug]/page.tsx` — statically generated project stories.
- `src/app/globals.css` — design tokens, custom layouts, animation, responsive styles.
- `src/components/ui/` — editable Radix-based shadcn/ui primitives.
- `src/components/research-scene.tsx` - interactive canvas-based statistical surfaces.
- `src/components/research-process.tsx` - scroll-driven research workflow.
- `src/components/theme.tsx` - persistent light/dark appearance with system preference support.
- `public/images/` — local photographs and original conceptual data illustrations.
- `public/bedanie-bulty-cv.docx` — public-facing résumé download.

The portfolio is based on the supplied résumé. LinkedIn could not be read directly; its profile link is included. Project write-ups describe documented contributions and methods without inventing results, accuracy scores, or impact figures. Publication summaries do not invent titles, DOIs, or journal links.

DAPS has conflicting dates in the source: its date column ends May 2026 while its description says “Present.” The website follows the date column and displays 2025–2026. Confirm this when updating the profile.

Reference contact details and the manager’s personal contact information are omitted from the public CV. The original `Resume.docx` is ignored by Git. To regenerate the public copy after a source update, run `python scripts/prepare-cv.py` (requires Python and lxml). Review any newly added source content before publishing.

The site uses email links and browser clipboard copying; no mail service, database, analytics, or API key is required. Fonts are optimized and self-hosted by Next.js after the build.

## Deployment

Import the GitHub repository into Vercel, select the Next.js framework, and use the default build settings. Other Node-based Next.js hosts are supported.

Set `NEXT_PUBLIC_SITE_URL` to the final origin, for example `https://your-domain.com`, then rebuild. This powers canonical URLs, social-image URLs, robots.txt, and the sitemap. On Vercel, the production project URL is used automatically if no custom origin is provided. Local builds use localhost for metadata and omit public sitemap entries until a production origin exists.

## Visual assets

Landscape photographs are illustrative, not photographs of the actual research sites:

- Water landscape: [Unsplash image](https://images.unsplash.com/photo-1470770841072-f978cf4d019e).
- Wind turbines: [Unsplash image](https://images.unsplash.com/photo-1466611653911-95081537e5b7).
- Agricultural landscape: [Unsplash image](https://images.unsplash.com/photo-1500382017468-9049fed747ef).

The statistical surfaces, research workflow, scatterplot, sampling diagram, and market trend illustrations are original canvas and SVG work. Conceptual charts are labeled and do not present actual research data.

## Updating the design

Fonts: Space Grotesk for headings, Geist for body text, and Geist Mono for scientific labels. Palette: sky blue, cool white, and deep midnight navy. Theme tokens in globals.css control every page and component. Reduced-motion preferences disable entrance and continuous decorative animation. All primary controls are keyboard accessible; the mobile navigation supports focus trapping and Escape.

## Appearance and research interactions

The header toggle switches light and dark themes and saves the choice under `bedanie-theme`. First visits follow the system preference. The theme is applied before hydration to avoid a flash of the wrong appearance.

The hero model explorer changes between spatial, machine-learning, and probability surfaces. Canvas animation is paused off screen, when the tab is hidden, when the visitor pauses it, and when reduced motion is requested. The research workflow uses scrolling to move observations into a fitted model and then into groups; its steps can also be selected with a keyboard or pointer. Reduced-motion visitors receive a static layout with all step descriptions visible. All visualizations are conceptual.

Browser tests run a separate production server on port 3100, leaving the local development preview on port 3000. Theme tests cover appearance persistence, system settings, all-page styling, mobile navigation, contrast, and research controls.
