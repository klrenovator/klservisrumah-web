# Security, Privacy, SEO and Performance Baseline

Captured: 2026-12-06 (UTC), before implementation
Repository branch: `arena/569677d6-klservisrumah-web`
Baseline commit: `7100e5ccb01f57f11cb74e92dfac3639fcb91759`

## Scope and verification limits

This is a saved pre-change baseline. It combines source inspection and local checks with the latest available read-only connector evidence. **The live production site, Google Search Console, fresh PageSpeed, and current Vercel settings could not be independently verified during this capture.** Do not treat source expectations or prior cached information as observed live behavior.

- Outbound network access in this workspace is restricted to GitHub, npm, and Python package hosts; no HTTP probe of `www.klservisrumah.my` or Google endpoints was available.
- Vercel read-only project/deployment/environment/domain calls made during this baseline returned `Access denied`. An earlier Vercel listing in the audit showed the project as Next.js and its latest production deployment as READY, but that was not revalidated here.
- A prior environment-variable listing returned an empty array. That is recorded as connector output only, **not** as proof that the deployment has no configured variables. No secret values were requested or inspected.
- No Google Search Console connector/data was available. No fresh Googlebot/AI crawler fetch or live header observation was performed.
- The repository contains a performance/search document dated 2026-12-07, which is after this baseline date, so its metrics are not used as a pre-change baseline.

## Baseline observations from source

### SEO, indexing and rendering

- `app/robots.ts` explicitly allows `*`, Google/Bing, Apple, and named answer/AI crawlers; it disallows `/api/` and `/_next/` and advertises `https://www.klservisrumah.my/sitemap.xml` and `/sitemap-news.xml`.
- Middleware contains extensive locale and canonical redirects. The matcher excludes robots and sitemap paths, among other static resources. No live redirect status or chain was observed.
- `next.config.mjs` sets `htmlLimitedBots: /.*/`, security headers, redirects, and immutable one-year caching for `/_next/static/:path*`. No live response headers or CDN behavior were observed.
- Source currently contains CSP with `script-src 'unsafe-inline'` and Google Tag Manager, plus `frame-src 'none'`, `frame-ancestors 'none'`, HSTS, COOP, and same-origin CORP. This is an inspected policy, not a live header capture.
- Sitemap source builds canonical URLs and language alternates from route data. Rendered sitemap contents, route availability and canonical/hreflang output were not fetched live.

### Forms, APIs and privacy

- Quick Quote currently submits `GET /api/inquiry`, placing the entered name, area, service, and message in query parameters. The API also implements POST; it parses `formData()` and then caps individual field lengths. A pre-parse POST body-size check is not present.
- `/api/error-log` caps the body and fields and uses best-effort per-process in-memory IP throttling. It reads the first `x-forwarded-for` value; Vercel's trusted-header behavior was not verified in this session.
- `/api/indexnow` and `/api/cron/perf-check` accept bearer authorization and query-string secrets. Their configured production callers were not verified.
- `/api/inquiry` redirects to the existing WhatsApp-prefill journey. No customer submission or WhatsApp redirect was sent during baseline capture.
- Analytics source waits for explicit `Accept analytics` consent and does not load GA before consent; its availability and conversion events were not tested in a live browser.

### Vercel and dependencies

- Project settings, current env-variable presence/targets, deployment domains and deployment status could not be revalidated because the read-only Vercel connector calls were denied. No Vercel setting or domain was changed.
- `npm audit` before implementation: one moderate advisory, `semver` 6.3.1 in the development dependency tree; `npm audit --omit=dev`: zero vulnerabilities.
- `npm run type-check`: passed.
- `npm run lint`: passed.
- Source audits passed for metadata consistency, i18n parity (1,228 keys × 3 locales), locale-tree coverage, topical map (29/29 services), specialty coverage (222 entries), and problem-content i18n (74 URLs).
- Build-output-dependent audits were not run because `.next/server/app` did not exist. A production build was not run for the baseline.

## Baseline measurements unavailable

| Requested measurement | Baseline result |
|---|---|
| Representative live indexed URL status codes, redirects and canonicals | Not captured; production HTTP access unavailable |
| Live `robots.txt`, `sitemap.xml`, news sitemap | Not captured; production HTTP access unavailable |
| Production response headers / cache behavior | Not captured; production HTTP access unavailable |
| Googlebot and AI search crawler accessibility | Not captured; no live fetch capability |
| Google Search Console clicks, impressions, indexing | Not captured; no Search Console data access |
| Live analytics and conversion behavior | Not captured; no browser session/customer submission |
| Fresh mobile and desktop PageSpeed / CWV | Not captured; PageSpeed endpoint unavailable |
| Current Vercel project settings and environment-variable presence | Not revalidated; read-only connector access denied |

## Comparison rule

For any available preview/local post-change checks, compare against the source-level facts and local command results above. Do not claim production SEO, traffic, CWV, analytics, or crawler parity based on local tests. Those comparisons require restored read-only Vercel access and authorized live measurement access.