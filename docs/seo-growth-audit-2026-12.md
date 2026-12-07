# KL Servis Rumah — SEO, trust & growth audit

**Audit snapshot:** 6 December 2026 (UTC)  
**Repository:** `klrenovator/klservisrumah-web`, branch `arena/607d7677-klservisrumah-web`, base `f0a6ed6`  
**Public site reviewed:** https://www.klservisrumah.my/  
**Scope note:** This evidence-based first pass uses the checked-out application, its build/test gates, sampled public pages and owner confirmations received on 6 December 2026. Search Console, Analytics, Google Business Profile, SSM, an authenticated production crawl, competitor accounts and internal records have not been independently accessed.

## Executive summary

The codebase is substantially more developed than a typical local-services site: it has 29 registered service pillars, 222 service specialties, localized English/Bahasa Malaysia/Chinese service and specialty content, 37 area records, 74 indexable problem pages, 216 blog topics, 42 tools, structured metadata, a sitemap, and AI-context files. The complete production build renders 4,141 HTML pages. Automated content and technical gates passed, and a full rendered-link check found no broken internal targets.

The owner confirms that the business serves **Kuala Lumpur, Selangor and Putrajaya**, provides all services currently listed on the site, and that existing website trust claims are accurate. This is recorded as owner attestation, not independent verification of the Google profile or official records; the owner does not wish to share supporting documents. The owner requested two scoped price options where applicable (labour + transport without materials, and labour + transport with specified materials), benchmarked to credible upper-market professional Malaysian rates for the owner's review, and a proposal for workmanship-only warranty periods. No prices or warranty periods are to change before owner approval. The requested broader homepage positioning is implemented in English, Bahasa Malaysia and Chinese. Keep existing approved project photos; a source-to-live gallery asset discrepancy is recorded below.

## Work actually completed

- Updated the homepage H1, supporting copy, site tagline/metadata and AI summary positioning to cover home repairs, renovation and maintenance across Kuala Lumpur, Selangor and Putrajaya. Updated English, Bahasa Malaysia and Simplified Chinese headline copy.
- Recorded the owner's confirmations and pricing/warranty instructions in `docs/business-confirmations-2026-12-06.md`; no prices, warranty periods, trust numbers or project images were changed.
- Updated Next.js from `15.5.22` to the patched `15.5.29` and refreshed vulnerable transitive dependencies/overrides (`sharp` `0.35.6`, `minimatch` `11.0.10`). This was a patch/security maintenance change, not a content or commercial change.
- Resolved the dependency scanner findings from **15 (2 critical, 4 high, 9 moderate)** to **0 vulnerabilities** (`npm audit`).
- Ran `npm run prebuild`: all configured content, i18n, sitemap-consolidation, pricing-integrity and estimator gates passed (329,897 estimator assertions; 0 failures).
- Ran `npm run type-check`, `npm run lint`, `npm run build`, `npm run audit:links`, `npm run audit:html`, `npm run seo:audit`, and `npm run audit:meta`: all exited successfully.
- Created the baseline findings report here. No page was deleted/merged, no URL changed, and no live deployment or external business profile was modified.

## Site and service inventory

Actual service registry in `config/services-data.ts` (29 pillars):

1. House Painting Services (`/services/painting`)
2. Plumbing & Leak Repair Services (`/services/plumbing`)
3. Ceiling & Partition Services (`/services/ceiling`)
4. Waterproofing & Leak Repair Services (`/services/waterproofing`)
5. Handyman Services (`/services/handyman`)
6. Complete House Renovation (`/services/house-renovation`)
7. Licensed Electrical Services (`/services/electrical`)
8. Water Heater Installation & Repair (`/services/water-heater`)
9. Ceiling Fan Installation & Replacement (`/services/ceiling-fan`)
10. Lighting Design & Installation (`/services/lighting`)
11. Professional Tiling & Tile Repair (`/services/tiling`)
12. Plaster Ceiling Design & Build (`/services/plaster-ceiling`)
13. Wall & Ceiling Skim Coat (`/services/skim-coat`)
14. Vinyl, SPC & Laminate Flooring (`/services/flooring`)
15. Epoxy & Polyurethane Flooring (`/services/epoxy-flooring`)
16. Roof Repair & Waterproofing (`/services/roof-repair`)
17. Kitchen Cabinet & Countertop (`/services/kitchen-cabinet`)
18. Custom Carpentry & Joinery (`/services/carpentry`)
19. Door Repair & Installation (`/services/door`)
20. Window Repair & Glass Replacement (`/services/window-repair`)
21. Locksmith & Smart Lock Services (`/services/locksmith`)
22. Glass & Aluminium Fabrication (`/services/glass-aluminium`)
23. CCTV & Security Camera Installation (`/services/cctv`)
24. Auto Gate & Motorised Gate (`/services/autogate`)
25. Welding & Metal Fabrication (`/services/welding`)
26. Aircon Service, Repair & Installation (`/services/aircon`)
27. Kitchen Renovation (`/services/kitchen-renovation`)
28. Bathroom Renovation (`/services/bathroom-renovation`)
29. Awning Installation Services (`/services/awning-installation`)

The registry also contains 222 named specialties. Actual booking availability for each remains an operational fact to confirm with the business; the registry is evidence of what the site currently advertises, not proof that every job is currently fulfilled.

## Crawl, technical SEO and content audit

### Automated findings

| Check | Result | Interpretation |
|---|---:|---|
| Production static HTML pages | 4,141 | Build generated the current route corpus successfully. |
| Sitemap routes (source build gate) | 4,114 | Sitemap generation and route consolidation gate passed. Live XML sampled; its shared last-modified value is 16 August 2026. |
| Rendered internal links | 312,968 checked | 0 broken internal targets across 4,141 rendered pages. |
| Source-only static links | 45 checked | 0 unresolved hardcoded targets. |
| HTML corpus | 660.3 MB raw; 153.7 MB gzip; median 156.6 KB | No fatal or warning findings under the existing HTML audit. Page weight is still a UX/performance watch item (see largest routes below). |
| Titles | 0 missing; 0 duplicate groups | 1 title over 70 characters (71 chars): `/ms/services/awning-installation/outdoor-roller-blinds`. 143 titles under 20 characters warrant locale-aware human review (short Chinese titles may be valid). |
| Meta descriptions | 0 missing; 0 over 200 characters | 436 under 50 characters. Review manually by locale before bulk rewriting; short Chinese descriptions can be legitimate. |
| JSON-LD | 0 parse failures; 0 NAP omissions; 0 breadcrumb URL mismatches | Existing automated schema consistency checks pass. No aggregateRating nodes were found by the audit, so the live displayed rating is not thereby verified. |
| hreflang/canonical | passed existing consistency check | The script found no hreflang on pages canonicalized to a different URL. |
| Image fetch priority | no pages with >2 high-priority images | This check does not measure actual Core Web Vitals. |
| i18n | 1,228 keys × 3 locales, no parity defects | Source parity checks pass; this does not replace native-language editorial review. |
| Localized service specialties | 222 × Malay/Chinese native blocks | Coverage/parity gate passed. |
| Problem content | 74 indexable problems, localized | Problem-locale validation passed. |
| Public crawler directives | robots permits major search and AI crawlers; sitemap listed | `/api/` and `/_next/` are disallowed. No live indexing coverage report was available. |

Largest rendered HTML pages by raw size include `/ms/soalan-lazim` (516 KB), `/` (515 KB), `/zh/chang-jian-wen-ti` (494 KB), `/ms/blog` (439 KB), `/ms/alatan` (426 KB), and `/faq` (422 KB). Gzip is materially lower, but these are candidates for real-device and Core Web Vitals review rather than an automatic rewrite.

### Live sample reviewed

- `/`: the H1 and supporting summary have now been broadened in English, Bahasa Malaysia and Chinese to home repairs, renovation and maintenance across Kuala Lumpur, Selangor and Putrajaya, as requested by the owner.
- `/services`: the page exposes the broad inventory and links to service pages. It describes “31 Services” while the app registry has 29 pillars (the page may count specialties differently); reconcile the displayed count.
- `/pricing` and `/ms/harga`: price content and units are present and broadly translated. At the time of this original audit, live rates were unchanged pending research and owner approval.

## Addendum — owner-edited December 2026 prices

The owner later edited the approved Google Sheet and explicitly asked that those amounts be applied. In the current working branch, I updated the 28 non-Locksmith service starting prices in English, Malay and Chinese, their matching first listed price rows, generated pricing data and AI-context summaries. These are working-branch changes only; they have not been merged or deployed. The owner subsequently reversed the red ❌ decision and instructed that Locksmith & Smart Lock Services stay on the website, so no URL was removed or redirected. After owner confirmation, the localized site starting price and price-bearing metadata now reflect the sheet's RM420 rate.
- `/projects`: the four records in checked-out `projects-data.ts` use `/hero-*.svg` category illustrations. The owner says existing genuine project photos are already approved and asks that no new photos be added. Reconcile source records with the intended live gallery; do not replace approved assets without direction or imply the SVGs are project proof.
- `/about`: live page says 1,200+ projects, 4.9 stars, 30-minute average response, insured operations, background-verified tradespeople and SIRIM-certified supplies. The owner confirms existing trust claims as accurate; actual GBP details and official records were not independently checked.
- Live sitemap sampled at `/sitemap.xml` shows `2026-08-16` dates for multiple routes; current sitemap source uses the stable release date `DEFAULT_CONTENT_DATE`, not build time. Refresh that value only after actual editorial review—do not mass-update lastmod dates to simulate freshness.
- Live robots file permits major search/AI bots and exposes both sitemap endpoints. This is crawler policy, not evidence that those systems index or cite the site.

### URL-level follow-up priorities

- **P1:** current public claim surfaces: `/`, `/about`, `/services`, `/pricing`, `/projects`, relevant `/areas/*`, and localized routes. Owner has confirmed current trust claims; do not request private documents. Keep this separate from independent GBP/SSM verification, which was not performed.
- **P2:** `/`, `/services`, `/pricing`, `/ms/harga`, `/zh/pricing` — align core positioning, “29 vs 31” service count, premium/value language, and (after owner approval) approved price scope.
- **P2:** `/projects` — reconcile the image paths in the page registry with the existing owner-approved photo gallery. Add no new photos; category SVGs are not case-study proof.
- **P3:** 436 short-description URLs and 143 short-title URLs from the generated metadata report — inspect by locale and search performance before editing.
- **P3:** high raw-size routes above — measure mobile LCP/INP/CLS against field data and optimize only demonstrated bottlenecks.

## Price and warranty audit (no price changes made)

The current data has a single `config/market-rates.ts` sample baseline plus a broad service registry and generated rate book. The generated book contains 78 published pricing values; tool tests validate consistency against that published data, not whether the prices represent the premium upper quartile of Malaysian contractors.

Examples visible in the live English pricing page:

| Advertised price | Published market comparator | Review issue |
|---|---|---|
| Minor plumbing: from RM280 | RM80–RM500 | Lower bound is below published starting quote; clarify that it is market context, not the actual offered price. |
| General handyman: from RM280 | RM40–RM180/hour or RM60–RM300/common task | A task price and hourly benchmark are not directly comparable; define minimum call-out, time/materials and travel scope. |
| TV mounting: from RM150 | RM80–RM300+ | Establish included bracket, wall type, TV size, cable routing, access and travel. |
| Painting: from RM450/room | RM300–RM900/room | Define room area, coats, paint grade, surface repair and whether materials are included. |
| Bathroom waterproofing: from RM1,000 | RM800–RM3,500 no-hack / RM4,500–RM9,000 with hacking | Clearly separate treatment method, prep, retile, disposal and workmanship/material warranty. |

These are the website's own current published comparators—not a fresh, multi-provider December 2026 market survey. No independently sourced competitor quotes, supplier costs, labour costs, margins or contract scopes were available. Therefore no reliable market minimum/median/upper-quartile/high-credible price matrix can be asserted here. Do not treat the above as the recommended premium price list. Before revising prices, obtain cost inputs, inclusion/exclusion rules, transport/call-out policy, material tiers, service guarantees and 5 credible like-for-like market references per major service category. Complex renovation stays inspection-based.

Warranty statements are not a clean single master policy: the homepage FAQ spans 30 days to 10 years; registry entries contain service-specific warranties (e.g. painting registry value says 1 year while its benefits say up to 2 years); service cards, pricing and individual content also state different service periods. The owner has clarified that the company's own cover is workmanship-only and product/material warranty belongs to the shop/manufacturer. Prepare a service-by-service workmanship proposal with scope and exclusions, then obtain owner approval before changing published periods.

## Local SEO, discovery and measurement

- The owner confirms primary coverage across Kuala Lumpur, Selangor and Putrajaya, and confirms all currently listed website services are offered. Site config records 49 locality names; the content build reports 37 area pages plus 15 non-twin suburb sets. Preserve existing routes; do not generate additional doorway pages or infer service-specific same-day availability from the broader coverage confirmation.
- Google Business Profile link exists in `config/site.ts`; the public site displays 4.9/5 and 120+ reviews, and the owner confirms current site trust claims. The profile itself was not independently checked, so live rating/count, profile name/category, hours, address visibility, categories and review responses remain not independently verified.
- Keyword volume, ranking, CTR, impression and conversion baselines were not accessible. There is no valid evidence here to rank English/Malay/Chinese keyword opportunities by volume or declare competitors' rankings/authority.
- No GSC, GA4, backlink index, PageSpeed field report, hosting console, deployment dashboard, SSM record, insurance certificate, licences, quotation data, review export or CRM booking outcomes were supplied or accessed. The app's source-level event tracking and privacy consent are not proof of account-level conversion data.
- Site has AI crawler access files (`/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/aeo-faq.txt`, `/site-summary.json`) and service/problem schema. That is useful machine-readable context, not a guarantee of AI Overview or LLM visibility.

## Owner confirmations and commercial instructions (6 December 2026)

The owner confirms that existing website trust claims are accurate and asks us to rely on that statement; they do not wish to share documents in chat. Future work may treat current claims as owner-confirmed, while clearly distinguishing that from independent profile or official-record verification. Do not invent stronger claims or increase numerical claims.

- Service regions: Kuala Lumpur, Selangor and Putrajaya. Owner says all currently listed website services are offered.
- Pricing proposal: for each service where the scopes are appropriate, prepare (1) labour + transport with materials excluded, and (2) labour + transport with a defined material type/grade and scope included. Explain minimum call-out, travel/access/parking, quantities, exclusions and inspection conditions. Benchmark to credible upper-end professional Malaysian rates—not cheap rates or extreme outliers. Present researched recommended rates to the owner; publish no changes until owner gives final approval.
- Warranty proposal: KL Servis Rumah's own warranty is workmanship-only. Product/material warranty remains with the shop, supplier or manufacturer. Research and propose credible service-specific workmanship warranty periods and exclusions for owner approval; change no live warranty terms before approval.
- Photography: retain currently owner-approved genuine project photos; add no photos now. The code registry points four project cards to `/hero-*.svg`, so reconcile these records with the intended live gallery before any future edit. Do not replace images without approval.
- Analytics: the owner will provide Search Console, GA4, Bing and PageSpeed data later. Do not claim those accounts/data have been analysed until then.

No private company documents are requested for these owner-confirmed instructions.
## Prioritized action list

| Priority | Action | Benefit | Effort / risk | Measurement |
|---|---|---|---|---|
| P1 | Maintain patched dependencies; keep lockfile reproducible and run `npm audit` in CI | Reduces known vulnerable dependency exposure | Low/low; completed this pass | CI audit reports zero known vulnerabilities |
| P1 | Keep current owner-confirmed trust claims accurate; independently verify only if a public profile/official check is later requested | Protects trust and prevents unsupported new claims | Low ongoing; do not ask for private documents | Public profile consistency when accessible; no unsupported claim edits |
| P1 | Apply owner-confirmed primary service regions (Kuala Lumpur, Selangor, Putrajaya) without adding unsupported service/SLA promises | Clear local coverage and fewer misleading expectations | Low; content already adjusted at homepage level | Lead quality by location when analytics arrive |
| P2 | Broadened homepage H1/summary in EN/MS/ZH; resolve visible 29/31 service count discrepancy | Better relevance and customer understanding | H1 completed; count needs owner/product taxonomy decision | GSC query/page CTR, qualified lead conversion |
| P2 | Reconcile the project image registry with the owner's existing approved gallery; add no new images | Avoids mismatch between project proof and placeholders | Medium; requires locating approved existing assets only | Every case card maps to an approved genuine asset and permission |
| P2 | Create authoritative price and warranty masters, then reconcile all locales/tools/pages | Fewer conflicting expectations and quote friction | High; requires commercial approval | Zero price/warranty parity discrepancies in automated check plus quote audit |
| P2 | Connect GSC/GA4 and measure WhatsApp/call/form lead outcomes | Enables evidence-based content and channel prioritization | Medium; account access needed | Baseline and monthly qualified-lead conversion by landing page |
| P3 | Editorially review short metadata by language; fix only poor/duplicate search snippets | Improve SERP relevance | Medium | Metadata QA + CTR changes, not character counts alone |
| P3 | Measure Web Vitals on real mobile devices / CrUX and address actual bottlenecks | Faster mobile experience | Medium | Field LCP/INP/CLS and conversion by device |
| P4 | Ethical editorial mentions, local associations and relevant property/home-improvement partnerships | Build genuine authority | Ongoing | Relevant referring domains and qualified referral traffic |
| P4 | Keep AI files/schema fact-based and update from verified entity/service records | Improve machine clarity without markup tricks | Low ongoing | Crawlable facts consistent across web and profiles; referral/citation tracking where available |

## 30-day execution plan

**Days 1–7 — Baseline and owner-confirmed facts**
- Preserve this branch's source snapshot; when the owner is ready, use GSC/GA4/Bing/PageSpeed exports to establish search, traffic, lead and field-performance baselines.
- Reconcile the 29-vs-31 service count and existing project image paths. Record the owner's confirmed primary areas and current trust statements without requesting private documents.
- Do not change URLs or bulk rewrite content.

**Days 8–14 — Pricing and workmanship proposals**
- Research comparable professional-market rates and build scoped material-included/material-excluded options with labour + transport included where applicable.
- Draft service-specific workmanship-only warranty recommendations, with product warranties clearly separated.
- Present both proposals for owner review. Publish no price or warranty changes until approved.

**Days 15–21 — High-intent conversion fixes**
- Use GSC/GA4 to pick 5–10 URLs with evidence of impressions/leads; improve only those pages' direct answers, scope/inclusions, internal links, CTA and translated equivalents.
- Reconcile project-card image paths against the owner's existing approved gallery (add no new photos now). Verify WhatsApp prefill, click/call/form conversion recording and form flow on mobile.
- Field test calculator outputs against approved operational rates; mark estimates indicative and distinguish lead clicks from qualified enquiries.

**Days 22–30 — Validation and reporting**
- Rebuild and rerun type, lint, content, i18n, schema, internal-link, HTML and metadata checks; compare before/after route counts and redirects.
- Test representative pages in EN/MS/ZH, WhatsApp, telephone, forms, calculators, canonicals, hreflang and noindex behavior.
- Publish a 30-day scorecard against the actual baseline; retain an audit log. No ranking/traffic uplift should be claimed before the data period elapses.

## 90-day growth plan and KPIs

- **Days 1–30: Owner-confirmed facts + baseline.** Record the owner's service-area and trust-claim confirmations, prepare pricing/workmanship warranty proposals, and establish measurement and field Core Web Vitals baselines when the owner supplies account data.
- **Days 31–60: Focused service/local wins.** Improve the strongest 5–10 high-intent service/problem/location pages; reconcile case-study pages to existing owner-approved photos (no new photo assets); ensure localized pages answer distinct language intent and reflect the same approved commercial terms.
- **Days 61–90: Controlled expansion.** Create only evidence-supported topic/location content gaps; win a few genuine editorial/local links; review organic and AI-originated sessions, enquiry quality, conversion and profitability with management.

**KPIs (populate after account access; do not invent targets):** GSC non-brand clicks/impressions/CTR and position by target cluster; index coverage and valid canonicals; organic landing sessions; WhatsApp/call/form submissions; qualified leads and booking rate by service/locale/location; cost/lead and average order value if CRM/finance data are available; assisted revenue; LCP/INP/CLS field distributions; review sentiment/count from official profile; real case-study coverage. Rankings and impressions are diagnostic measures, not business outcomes.

## Remaining inputs and approvals

1. GSC, GA4, Bing and PageSpeed data when the owner is ready to share it; event/conversion definitions if available.
2. For pricing recommendations: current cost/scope rules (labour, transport, material grade/quantity, minimum call-out, travel/access conditions and any margin floors) and the final owner decision on proposed rates.
3. Owner review and approval of the proposed service-specific workmanship warranty schedule.
4. A public Google Business Profile URL only if independent rating/category/hour checks are wanted; no private credentials or business documents are requested.
5. If the owner wants `/projects` source updated later, confirm which existing approved photo paths should be used. No new photo assets are requested.

**No keyword-rank baseline, revenue baseline, independent GBP rating, official SSM verification, completed competitor upper-quartile price matrix or live mobile performance score is claimed in this report.**
