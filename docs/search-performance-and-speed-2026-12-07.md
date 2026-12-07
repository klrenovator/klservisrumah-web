# Search performance, indexing & PageSpeed review

**Data received:** 7 December 2026. Source CSVs and JPG screenshots are preserved unchanged in `data/seo-exports/2026-12-07/`. The exports contain different products/filters and must not be added together as if they were one metric. This review is based on the supplied material and the public PageSpeed report link, not direct authenticated GSC/Bing account access.

## Key takeaways

- Search visibility is growing: Google Search Console's 91-day chart export (6 Sep–5 Dec) reports **3,793 clicks and 214,243 impressions**; the accompanying GSC Insights screenshot shows **3.79K clicks (+283%) and 214K impressions (+306%)** for the last three months.
- The growth is largely non-brand: the GSC screenshot reports **97% non-branded / 3% branded** traffic. This is a good discovery signal. Keep measuring leads and revenue separately; clicks/impressions are not bookings.
- Mobile contributes most Google clicks, while desktop average position is materially weaker in the export. Improve high-impression pages with page-specific intent and snippets rather than publishing many more pages.
- Current supplied mobile PageSpeed Lighthouse result is already **95 Performance**. CrUX reports a passing origin-level Core Web Vitals assessment, but this exact homepage has insufficient URL-specific field data. The provided desktop link could not be separated from the mobile report by the available page extractor; no desktop score is claimed.
- A small, safe performance fix was made: the responsive header logo now declares its actual small-screen width to Next/Image. Lighthouse showed that mobile was downloading a 360px logo candidate while displaying it at about 133px. The updated `sizes` values should let the browser select a smaller candidate. This is not yet a new live PageSpeed result; production must be deployed and retested to measure the score delta.

## Google Search Console — 91-day export

`Chart-3.csv`, `Countries-2.csv` and `Devices-2.csv` agree on the same full-window total:

| Measure | 6 Sep–5 Dec 2026 |
|---|---:|
| Clicks | 3,793 |
| Impressions | 214,243 |
| Calculated overall CTR | 1.77% |
| Screenshot change shown by GSC Insights | Clicks +283%; impressions +306% |

The screenshot identifies Malaysia as about **95%** of clicks and non-brand as **97%**. Device rows in `Devices-2.csv`:

| Device | Clicks | Impressions | CTR | Average position |
|---|---:|---:|---:|---:|
| Mobile | 2,689 | 148,286 | 1.81% | 7.15 |
| Desktop | 1,066 | 64,584 | 1.65% | 17.75 |
| Tablet | 38 | 1,373 | 2.77% | 10.86 |

### Trend worth acting on

In the daily chart, first 30 days versus last 30 days:

| Window | Clicks | Impressions | CTR | Impression-weighted avg. position |
|---|---:|---:|---:|---:|
| 6 Sep–5 Oct | 1,227 | 61,350 | 2.00% | 9.27 |
| 6 Nov–5 Dec | 1,286 | 82,215 | 1.56% | 11.10 |

Impressions rose substantially while clicks were nearly flat and CTR/average position weakened. This suggests more visibility on a broader set of queries, but insufficient click share on some of that expanded reach. These periods are only a directional comparison; daily positions fluctuate and are not a controlled experiment.

### Existing winners and high-impression opportunities

From the top-page export (position and click rows are from `Pages-2.csv`):

- `/` — 2,984 impressions, 158 clicks, 5.29% CTR, average position 5.62.
- `/tools/painting-calculator` — 7,686 impressions, 96 clicks, 1.25% CTR, position 4.96: strongest snippet/intent review opportunity in the top rows.
- `/blog/loose-hollow-tiles` — 2,805 impressions, 87 clicks, 3.10%, position 5.70: protect and add relevant service/quote pathways without diluting the answer.
- `/services/window-repair` — 2,681 impressions, 87 clicks, 3.25%, position 9.04: strong candidate to improve service scope, local trust and title/snippet.
- `/services/door` — 1,736 impressions, 61 clicks, 3.51%, position 8.76; `/services/door/fire-rated-door-installation` — 740 impressions, 37 clicks, 5%, position 4.94.
- `/services/tiling` — 2,020 impressions, 57 clicks, 2.82%, position 7.70.
- `/services/handyman` — 1,245 impressions, 48 clicks, 3.86%, position 7.69.
- `/areas/kota-damansara/welding` — 2,272 impressions, 40 clicks, 1.76%, position 7.18.
- `/tools/tv-mount-advisor` — 950 impressions, 37 clicks, 3.89%, position 5.86.

GSC screenshots also show rising queries/pages including “door repair near me”, welding services, hollow-tile repair, tile repair and “harga pemasangan aircond 2026”. Protect these relevant landing pages and measure enquiry actions before expanding them.

`Queries.csv` and `Pages*.csv` are top-row exports capped at 1,000 rows, and query exports omit some searches for privacy. Their row sums do not equal the chart total; do not use those sums as the full-site total. For example, the query export's leading row is “kl servis rumah” (60 clicks, position 1.19), while GSC Insights presents an additional query set.

A separate `Chart-2.csv` / `Countries.csv` / `Devices.csv` set totals **875 clicks / 37,904 impressions** for the same dates, despite the filters file saying “Last 3 months”. It is evidently a different GSC property/view/filter than the 3.79K / 214K set. I have kept the datasets separate rather than merging them or guessing the cause.

## Indexing and sitemap signals

The supplied `Critical issues.csv` reports these URL counts:

- Page with redirect: **360**
- Not found (404): **265**
- Excluded by noindex: **23**
- Blocked by robots.txt: **13**
- Alternative page with proper canonical: **4**
- Crawled — currently not indexed: **695**
- Duplicate, Google chose different canonical: **41**
- Discovered — currently not indexed: **595** (the export labels this row validation “Passed”)

These are status buckets, not proof that every row is an error. Redirect/noindex/robots exclusions can be intentional. The upload contains aggregate counts rather than the URL-level lists needed to distinguish expected redirects and private/system URLs from actual lost pages. The existing source audit found no broken internal links in the generated website; that does not eliminate old external URLs or historical 404s. **Do not remove pages or change canonicals in bulk.** Next step is to export example URLs for the 265 404s, 695 crawled-not-indexed, 595 discovered-not-indexed and 41 alternate-canonical rows, then compare each against current sitemap/canonical/internal links and performance before deciding.

Sitemap exports/screenshots:

- `https://www.klservisrumah.my/sitemap.xml`: Success, **4,114 URLs**, last processed **4 Dec 2026**.
- `https://www.klservisrumah.my/sitemap-news.xml`: Success, **216 URLs**, last processed **27 Aug 2026**.
- `https://klservisrumah.my/sitemap.xml` (non-`www`): Success, **4,739 URLs**, last processed **27 Aug 2026**.

The source application's current `robots.txt` names the canonical **www** sitemap and news sitemap. The older non-www submission has 625 more discovered URLs than the current canonical sitemap and has not been read since August. Verify that HTTP/non-www URLs redirect to their www equivalents, then remove the stale non-www sitemap submission in Search Console and keep the current www sitemap. Do not add 625 URLs merely to match the stale export. The news sitemap's old processing date also merits a post-deploy resubmission/check. Bing's exported “Important pages missing in sitemaps” warning gives no URL, so it cannot yet be safely fixed by code.

## Bing Webmaster / other exported SEO signals

- Bing Webmaster performance CSV and screenshot cover 7 Sep–5 Dec: **157 clicks / 3,622 impressions** (about 4.34% calculated CTR). This is separate from Google data.
- Bing/SEO summary flags 1 “important page missing from sitemaps”, an IndexNow setup recommendation, 103 short meta descriptions and a low-quality-referring-domain warning. The summary does not identify the missing URL, and its metadata sample differs from the local 4,141-page audit; diagnose by URL rather than globally lengthening descriptions (short Chinese snippets may be appropriate).
- `ReferringDomains` export contains only one listed referring domain (`penangrenovations.com`, 2 links). Treat this as the supplied tool's limited export, not proof that the complete backlink graph has only one domain. Build link earning through real suppliers, property/renovation partners and useful editorial assets; do not buy or automate links.
- IndexNow is already implemented in source (`app/api/indexnow/route.ts`) with a public verification-key file and a registry-derived canonical URL list. The route requires the private `INDEXNOW_SECRET` environment variable and fails closed if it is absent. Do not publish or send the secret in chat. The Bing recommendation may reflect absent/unobserved submissions or configuration; verify the Vercel variable and trigger/log successful submissions after deployment rather than rebuilding an endpoint that already exists.
- GSC search appearance export reports product snippets: 29 clicks / 756 impressions; review snippets: 0 clicks / 13 impressions. The schema audit did not find sitewide aggregate-rating markup. Do not add review markup just to chase rich results; keep ratings consistent with visible, owner-confirmed content and Google's current policies.

## AI citation exports

The AI report files show 933 citation events in the daily overview and 168 page rows in the AI page report (the page report's citation total differs because it is a separate aggregation). Top rows include the smart-lock buying guide (82), paint-brand comparison guide (39), ceiling materials page (35), double-swing autogate specialty (34), flooring skirting specialty (29) and gypsum-vs-plaster ceiling article (28). The export does not identify the AI platforms or attribution methodology; treat these as vendor-reported citation signals, not verified Google AI Overview counts. Preserve the cited pages, keep facts current, and add conversion pathways where relevant.

## PageSpeed Insights — supplied report

Report run shown in PageSpeed: **7 Dec 2026, 1:47 AM**. The extracted report is a mobile Lighthouse 13.6 run on a Moto G Power, 412×823, simulated slow 4G. The supplied “desktop” URL returned the same mobile report in the available page extraction, so desktop scores cannot be confirmed from these links here.

| Metric | Supplied mobile report |
|---|---:|
| Lighthouse performance | **95** |
| Accessibility / Best Practices / SEO | 89 / 100 / 100 |
| Lab FCP / LCP / TBT / CLS / Speed Index | 1.6 s / 2.5 s / 150 ms / 0 / 2.2 s |
| Origin CrUX LCP / CLS / INP | 1.7 s / 0 / N/A |
| Origin CrUX FCP / TTFB | 1.6 s / 0.5 s |
| Core Web Vitals assessment | Passed at origin level; exact URL lacked enough field data |
| Collection period | 7 Nov–4 Dec 2026 |

Opportunities reported are estimates, not guaranteed score gains: image delivery about 22.4 KiB; header logo about 14.0 KiB potential savings (served 360×92 for a 133×34 display); hero photo about 8.4 KiB; legacy JS about 11.8 KiB; one 18.1 KiB render-blocking stylesheet with an estimated 450 ms delay. The page DOM contained 3,394 elements; LCP breakdown listed 250 ms resource delay and 540 ms render delay. Lighthouse flagged no strong preconnect candidate.

### Speed change made

`components/ui/logo.tsx` now tells Next/Image the actual responsive header widths: 133 px below 430 px, 156 px below 640 px, and 203 px above. Before, all header breakpoints advertised the medium 203 px width, causing the tested phone to select a 360 px candidate for a 133 px logo. Local WebP estimates from the same source image: 360px/q75 ≈15.0 KB; 256px/q75 ≈9.2 KB. Actual transfer savings on users' devices will vary. This is a targeted low-risk correction, not a promised Lighthouse score increase.

Other observations: the current hero photo already uses high fetch priority and WebP optimization; q65 output was about 17.7 KB at 750px. Reducing hero quality to chase the estimated 8.4 KB risks degrading the most visible brand image for little absolute savings, so it was left unchanged. The 95 mobile score and passing origin field assessment are already strong; avoid a risky redesign for marginal score points.

## Recommended implementation order

1. **P1 — Sitemap hygiene:** keep `www` canonical, verify the non-www redirect and remove the stale non-www sitemap submission from GSC; inspect the exact URL named by Bing's missing-sitemap finding. Recheck the news sitemap.
2. **P1 — Index coverage triage:** export sample URL lists for the 265 404s, 695 crawled-not-indexed, 595 discovered-not-indexed and 41 canonical discrepancies. Compare with the current 4,114-URL canonical sitemap, redirects, canonical tags and search performance. Fix only valuable URLs with a concrete defect.
3. **P1 — Site speed follow-up:** deploy the responsive logo `sizes` fix, then rerun PSI on both device factors using the exact canonical production URL. Compare the same Lighthouse environment and capture desktop/mobile results. Keep the existing performance score baseline for a fair before/after.
4. **P2 — CTR opportunities:** prioritize the painting calculator, welding near-me intent, window repair, tiling and high-value door pages. Improve title/description and direct answers only after checking actual query-to-page mapping; preserve strong pages and stable URLs.
5. **P2 — Lead tracking:** add/validate WhatsApp, telephone and form completion measurement. The supplied reports measure search visits, not qualified leads or revenue.
6. **P3/P4 — Authority & AI:** identify genuine referring domains and ethical partner/editorial opportunities; continue tracking AI citations, but do not treat unlabelled vendor counts as one platform's verified reach.

No ranking number-one guarantee is possible. The data does show meaningful growth and extensive non-brand discovery; the path to better performance is to maintain current technical health, lift click share on high-impression intents, validate indexing issues with URL-level evidence and measure real enquiries.
