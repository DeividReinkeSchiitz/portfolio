This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Use Node.js 22 and npm. Install the locked dependencies and start the development server.

```bash
npm ci
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

To run the private typography preview, extract GT Planar Regular Trial outside the repository and start the server on loopback with the extracted font path.

```bash
PORTFOLIO_PREVIEW_FONT_PATH="/absolute/path/to/GT-Planar-Regular-Trial.otf" npm run dev -- --hostname 127.0.0.1
```

Righteous is bundled locally and its license is available in `public/fonts/Righteous-OFL.txt`. The private preview uses the trial for supported ASCII glyphs and Arial for the accented glyphs the trial omits. The distributable build uses Raleway for body text.

## Projects and languages

Home, Projects, Timeline, and Contact are available under `/pt` and `/en`. The URL determines the language of each page. At `/`, the site uses the preference saved by the language selector, then the browser language, with Portuguese as the fallback. Unrecognized page paths return 404.

Projects renders the full catalog, with professional work before learning projects. The home links to `/{locale}/Projects#professional`. Select a professional project's cover or primary link to read its case study. The app icon and name open a dialog with screenshots and product links, also available at `/{locale}/Projects#{id}`.

The Capela card and its dialog both link to the full case study at `/{locale}/Projects/capela`. Append `#arquitetura` for the AWS chapter or `#scheduled-update` to compare the two scheduled publishing designs. Both anchors work in either language. The copy lives in `src/app/[locale]/Projects/capela/locales/`.

The IELB+ case study at `/{locale}/Projects/ielb-plus` uses fictional examples that run in the browser. Both languages live in `src/app/[locale]/Projects/ielb-plus/locales/`.

- Compare PDF audiences in `#documentos`, explore the AWS request paths in `#arquitetura` or simulate a slide break in `#paginacao`.
- In `#lotes`, compare 100 and 101 names to see the lookup boundary. Use `#retomada` to explore a lost acknowledgement and the next CSV import.
- In `#planos`, compare concurrent joins, retries and a failed counter update. Use `#continuar` to toggle published devotionals and check how the reading position and completion change.

The INT6 case study at `/{locale}/Projects/int6` covers localization in the provisioning API. In `#idioma`, compare new installations, concurrent requests and legacy records. In `#concorrencia`, compare isolated request contexts with a hypothetical shared language. Both simulations use fictional examples in the browser. The copy lives in `src/app/[locale]/Projects/int6/locales/`.

To add an app or project, add its metadata to `PROJECTS` in `src/app/[locale]/Projects/constants.ts` and add its copy under the same ID in both project locale files. Use a unique lowercase ID with hyphens and classify the entry as `professional` or `learning`. Add local images under `public/projects/` when available, and set `images` to an empty array for a project without images. The links are independent, so a professional project can list only its site with `kind: "product"`.

- Typed translation hook: `src/services/i18n/hooks/useTranslation.ts`.
- Shared UI copy: `src/services/i18n/locales/{pt,en}.json`.
- Project copy: `src/app/[locale]/Projects/locales/{pt,en}.json`.
- Experience copy: `src/app/[locale]/Timeline/locales/{pt,en}.json`, keyed by stable event IDs.
- Language negotiation for `/`: `src/proxy.ts` and `src/services/i18n/utils.ts`.
- HTML language and static locale generation: `src/app/[locale]/layout.tsx`.

The resume download follows the active language. Public professional facts remain subject to `AGENTS.md`; local edits do not publish changes to LinkedIn.

The learning section shows `FEATURED_LEARNING_IDS` in order. The remaining projects are available under the expandable list. Each interactive case study figure has a link button that copies the localized URL of the demo without query parameters.

Case studies use static Open Graph and Twitter cards from `public/share/`. Run `npm run covers:build` when changing a case study title, its localized `coverTopic`, the project color or the artwork in `public/projects/{id}-cover.webp`. Commit the resulting JPEGs. Generation uses local fonts and artwork and runs separately from the site build.

## Verification

Run `npm run typecheck` and `npm test` for TypeScript and focused locale, metadata, catalog, and translation-preservation checks. Run `npm run test:routing` after a production build to check route statuses, rendered languages, and static generation. `npm run lint` uses ESLint's flat configuration.

## Production

Run `npm run build` to generate the production site in `build/`. See the [deployment guide](docs/DEPLOYMENT.md) for the SSH preflight, manual GitHub Actions workflow, verification and recovery steps. Local connection settings and VPN profiles belong in the ignored `.deploy/` directory.

## Resume

The portfolio hosts the English and Portuguese resume PDFs from `public/resume/`. To compile and publish both versions locally with the containerized LaTeX toolchain, run:

```bash
npm run resume:build
```

Docker is the only LaTeX runtime dependency on the host. The `.tex` sources stay locally under `resume/`, are Git-ignored because this repository is public, and are not served by the Next.js application.
