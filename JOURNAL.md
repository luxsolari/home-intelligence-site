# Home Intelligence site

## 2026-12-21 — Preserve the original Pages URLs

- The active site is maintained in homeintelligence/homeintelligence.github.io. This former site now forwards docs/index.html and docs/legal.html to their equivalents, keeping query strings and fragments with JavaScript. Included a fallback link and no-script refresh. Left existing asset URLs intact.
- Checked both destinations and the redirect diff. GitHub does not redirect project Pages when a repository moves. Verify the old production links after deployment.

## 2026-12-21 — Identify Supabase Auth and Storage

- Updated the Supabase caption in docs/index.html to “Autenticación y almacenamiento”. Verified Auth calls and avatar storage in the application. Checked the one-line site diff and whitespace. PostgreSQL and Vercel labels unchanged. Live verification follows deployment.

## 2026-12-21 — Shorten the Vercel label

- Changed only the Vercel caption in docs/index.html to “Infraestructura”. Kept the link and Supabase caption. Checked the single-line diff and whitespace. Live verification follows deployment.

## 2026-12-21 — Show all eight technologies in two desktop rows

- Added the PostgreSQL press elephant (docs/assets/tech/postgresql.png) and the inline shadcn/ui logo from apps/v4/components/icons.tsx in docs/index.html. Updated Supabase to “Autenticación e infraestructura”. CSS uses four columns above 760px and two below or at that width.
- Checked the eight visible marks, row and column counts, label and document width in Chromium at eight widths in both themes. Reviewed desktop and narrow screenshots. Live verification follows Pages deployment.

## 2026-12-21 — Identify the technologies behind Open and the hosted demo

- Added six linked marks and Spanish role labels in docs/index.html, responsive styling in docs/styles.css and theme switching in docs/script.js. The nine SVGs under docs/assets/tech come from vercel.com/geist/brands, react.dev/images/brand, typescriptlang.org/branding, tailwindcss.com/brand and supabase.com/brand.
- Checked app package.json and Tailwind import. Identified Vercel as demo hosting only. Local assets avoid external image requests. Chromium decoded all six icons in both themes and checked eight widths. Production check follows Pages deployment.

## 2026-12-21 — Publish Spanish legal, use and privacy notices

- Added docs/legal.html and updated docs/index.html and docs/styles.css. Both footers link to the notices and Open’s MIT license. Added terms and privacy links near demo access.
- Checked public author email, demo login analytics script, app session and storage code, GitHub Pages IP logging, provider documentation and Argentine statutory sources. Chromium tested three anchors and MIT in both themes, with four widths per page. Live checks follow deployment.
- Left the postal address out at the owner's direction. Article 6 applicability, provider retention and transfer arrangements remain for legal review. Avoided claiming all demo data vanishes hourly or setting future sales terms.

## 2026-12-21 — Simplify source navigation

- Replaced “Código de Open” with “Código fuente” in docs/index.html and removed the same phrasing from the license paragraph. The heading still identifies Open.
- Checked that the navigation label points to the existing #codigo section and the old phrase is absent. No link or asset changes. Live check follows deployment.

## 2026-12-21 — Pair the desktop summaries and remove phone variants

- Used the original light PNG alongside the supplied dark PNG. Removed the phone chapter, shortcuts, gallery entries, styling and six phone files from docs. Kept responsive layout and zoom. Both themes now use the same file naming scheme.
- Local Chromium checked all 14 desktop images per theme, native dimensions, original links, no phone references, gallery controls and layout at 11 widths. Public hash verification follows deployment. Files in docs/assets, index.html, script.js and styles.css.

## 2026-12-21 — Replace the dark desktop summary

- Used the supplied PNG unchanged for Patrimonio familiar in docs/assets/dark/resumen.png. Updated docs/index.html and docs/script.js for the different formats in each theme. Preserved the light and phone captures.
- Local Chromium checked the preview, original link, native dimensions and all 17 gallery views per theme. Checked layout at 11 widths. Public byte comparison follows deployment. No changes to application calculations.

## 2026-12-21 — Explain what the account figures tell you

- Reframed the opening of #recorrido and #cuentas in docs/index.html around spotting a spending trend, projecting its impact and distinguishing net worth from cash on hand. No AI or automatic advice claims.
- Checked the five Spanish text changes in Chromium at four widths from 320 to 1440, including light and dark layouts. No asset or behavior changes. Public verification follows deployment.

## 2026-12-21 — Focus the tour on everyday tasks and sharpen the gallery

- Revised docs/index.html and script.js to remove named demo scenarios and fixed example balances from the tour. Kept the shared fictional data notice at demo entry. Capped the enlarged image width in styles.css.
- Recaptured docs/assets/{light,dark} in Chromium at 2×, hiding the demo banner only during capture and framing desktop views around the work area. No demo records saved. Archived previous JPEGs and capture PNGs outside the site. Lossless WebP decoded RGB matched all 34 originals. Inspected both themes side by side.
- Chromium checked 28 desktop views at 2304×1728 and six mobile views at 780×1688, gallery controls, theme selection and document width at 11 sizes. Live verification follows deployment. No physical device checks.

## 2026-12-21 — Match the walkthrough to the theme and compare editions by feature

- Updated docs/index.html, styles.css and script.js. Shared type sizes, initial system theme, saved light/dark preference, four linked brand signatures and Open-specific licensing. Replaced edition cards with a selectable table and differences filter. Desktop editions remain upcoming.
- Captured 17 paired views from the public Bruno demo in docs/assets/light and dark, including three mobile views per theme. No records submitted. Retired the mixed originals from Pages and retained their history. Added the official master and light edition assets.
- Chromium loaded the theme-specific logos and all 34 images, exercised the gallery, calculator, plan links, filter and reload preference, and checked document width at 11 sizes in each theme. Visual review caught a calculator rule crossing out the filter. Scoped it to the fieldset and retested. Live verification follows Pages deployment. No device testing.

## 2026-12-21 — Compare the three Home Intelligence editions

- Added #ediciones after the setup FAQ in docs/index.html, responsive rules in docs/styles.css and the three original dark edition SVGs under docs/assets.
- Open is available with Activos. Personal and Pro are planned paid desktop editions for macOS and Windows. No prices, release dates or Pro offline claims. Only Open links to available code.
- Local Chromium decoded the three SVGs and 17 demo views. Checked overflow at eight widths from 320 to 1440 and inspected desktop and phone screenshots. Production check follows Pages deployment.

## 2026-12-21 — Expand the Casa Ejemplo walkthrough

- Replaced the single six-view selector with four task-based chapters, three mobile views, a keyboard-accessible viewer with zoom, demo exercises and setup questions. Files in docs/index.html, script.js, styles.css and assets.
- Added ten captures from the public Bruno demo and the archived rent projection form. Used fictional examples only, without saving demo records. Kept the existing projection calculator and direct demo links.
- Local Chromium decoded all 17 distinct images, switched all 14 desktop views, exercised the viewer, zoom reset, FAQ and rent toggle. No document overflow at 320, 390, 768, 851, 1024 and 1440 px. Checked the public /about destination. Physical phones untested. Production verification follows deployment.

## 2026-12-21 · Public application source

- Updated docs/index.html to replace the access restriction with Código abierto, a repository button and the README's Run locally section. Retained the demo.
- Confirmed public visibility, MIT metadata and HTTP 200 without authentication. Checked the README heading and removed the obsolete private claim. Live verification follows Pages deployment.

## 2026-12-21 · Published on GitHub Pages

- GitHub rejected private Pages with HTTP 422. Lux authorized making the showcase public. The app remains private.
- Run 50947724826 deployed main /docs at https://luxsolari.github.io/home-intelligence-site/. HTTP 200 and live Chromium checks repeated at all four widths, including the six screenshots and rent toggle.
- No outstanding deployment steps. Demo login page inspected without submitting any transactions.

## 2026-12-21 · First Spanish showcase

- Added docs/index.html, styles.css, script.js and assets. Used the application's fonts and mark, the Casa Ejemplo demo captures from December 21 and the launch question.
- Checked the live demo login for roles and hourly resets. Chromium loaded all six images at 320, 390, 851 and 1366 px without document overflow. Removing rent gave $1,070,000.
- GitHub reports private visibility and MIT for the app. Avoided a public download claim. Only the site files go into Pages.
- Pending GitHub Pages activation and public smoke test.
