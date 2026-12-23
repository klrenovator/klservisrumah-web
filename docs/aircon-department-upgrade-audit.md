# Aircon Department Upgrade — Implementation Audit

**Branch:** `arena/a15e116b-klservisrumah-web`<br>
**Updated:** 6 December 2026 
**Status:** Implementation and validation complete; production build and generated-page smoke checks passed.  
**Only price authority:** [Alfazal Air Care Simple Price List — Google Sheet](https://docs.google.com/spreadsheets/d/1mO1dPbcvOs1KWfCTKcZ1qqBgBVK4hr_wJhDv8eYjUdo/edit)

## Non-negotiable pricing and scope rules

- Read prices and published service scope from the Google Sheet only. The reference website and previous KL Servis Rumah copy are not pricing authorities.
- Do not state that the aircon unit is included or excluded from installation. The sheet does not specify equipment supply.
- Do not assume standard included quantities of copper, insulation, wiring, drain pipe, brackets or other materials. The sheet lists material rates separately but does not state a standard included allowance. Ask customers to confirm scope, quantities and charges in writing.
- A symptom such as weak or no cooling does not establish a refrigerant leak or justify a top-up recommendation. Diagnose and leak-check first; refrigerant is charged per PSI actually used.
- Do not extrapolate beyond published equipment and HP bands. Window units are not offered; ducted, VRF and central systems have no fixed rate in the sheet and require a written quotation.

## Approved price-card facts used by the implementation

The sheet has **103 approved price rows**. Core published examples are shown here; the full price catalog is in `config/aircon-pricing.ts` and the service/cost UI reads from that catalog.

| Service | Published examples |
|---|---|
| Normal servicing | Wall: RM120 / RM140 / RM170 for 1.0–1.5 / 2.0–2.5 / 3.0–3.5 HP. Cassette: RM160 / RM200 / RM230 / RM290 / RM340 across the five published bands. Floor-standing 3.0–5.0 HP: RM350. |
| Chemical wash | Wall: RM160 / RM210 / RM250. Cassette: RM190 / RM230 / RM270 / RM320 / RM370. Floor-standing 3.0–5.0 HP: RM400. |
| Chemical overhaul | Wall: RM640 / RM780 / RM890. Cassette: RM780 / RM880 / RM1,070 / RM1,250 / RM1,300. The sheet defines the overhaul rate as the combined dismantling + chemical-wash + installation package; do not add those rows again. |
| New installation | Wall: RM360 / RM420 / RM460. Cassette: RM390 / RM450 / RM520 / RM580 / RM650. Equipment supply and standard included-material quantities are unspecified. |
| Dismantling | Wall: RM120 / RM150 / RM180. Cassette: RM200 / RM200 / RM280 / RM280 / RM350. |
| Relocation | Wall: RM530 / RM620 / RM690. Cassette: RM640 / RM700 / RM850 / RM910 / RM1,050. The published totals include dismantling, RM50 transport and installation. Same-address reinstallation is dismantling plus new installation, without relocation transport. |
| Gas and diagnosis | R22 RM2.50/PSI; R32 and R410A RM3.00/PSI. Leak detection RM120/job. Other diagnosis, leak-repair, parts and PCB/compressor rows retain the sheet's fixed/from/range semantics and units. |
| Materials and maintenance | Separate material prices and seven annual maintenance packages remain itemized in the published catalog. No standard included quantity is inferred. |

### Bulk rates

The current `Bulk & Discounts` sheet is the authority for the bulk ladders. Wall-mounted rates begin at five units: discounts of 5%, 10%, 15%, 20% and 25% apply at 5–9, 10–19, 20–49, 50–99 and 100+ units, respectively, rounded to RM. For example, 1.0–1.5 HP normal service is RM114 / RM108 / RM102 / RM96 / RM90; chemical wash is RM152 / RM144 / RM136 / RM128 / RM120. Each service is counted separately; tiers do not stack. The 100+ tier requires written confirmation after a site check.

Cassette pricing uses its own five-band ladder and the same 5% / 10% / 15% / 20% / 25% tiers. It is calculated from each band's own approved standard rate and rounded to RM. At 100+ units, the job is confirmed by written quotation after site check. Never mix cassette and wall-mounted quantities or rates.

## Implementation coverage

- `config/aircon-pricing.ts` is the central transcription of approved rows and bulk rules. Missing required starting-price lookups throw rather than silently falling back.
- The Aircon service page and cost page show the published price catalog in the active locale. Service copy distinguishes published rates from written, job-specific scope confirmation.
- Installation estimator uses the selected equipment type and approved HP band only; it no longer adds a fabricated copper allowance. Calculator copy does not assert equipment supply or included-material quantities and asks customers to confirm scope in writing.
- Gas estimator uses approved refrigerant and leak-detection rows; it does not infer a gas requirement from symptoms. Fractional MYR formatting is preserved.
- Electricity and savings calculators explain user-entered inputs and illustrative assumptions.
- Room-size and BTU calculators now show only a calculated illustrative cooling-load value. They do not convert the result to an HP band or recommend equipment; localized copy explicitly requires professional assessment before selection.
- Aircon problem pages had obsolete cost bands removed, and symptom-to-diagnosis claims were reviewed across English, Malay and Chinese. Possible causes and remedies are labeled as conditional on inspection; symptom pages do not claim a specific failed part, refrigerant loss, chemical wash requirement or repair cost based on symptoms alone. Breaker-trip content also warns against repeated resetting or bypassing protection.
- All eight Aircon specialty entries have Malay and Chinese native content. Installation-focused content no longer asserts a 7-foot included material quantity or whether the customer supplies the unit.
- Four Aircon articles were revised in English, Malay and Chinese: reading the approved rate card, chemical wash vs overhaul, refrigerant/leak detection, and installation scope. They link to the valid Aircon service route.
- The five Aircon installation service-cluster pages now also have separate, server-rendered Malay and Chinese URLs, authored native title/intro copy, localized bullet/FAQ content, written-scope guidance, and three-way hreflang. Previously those five cluster URLs existed only in English.
- Five Aircon installation specialty cluster summaries were rewritten to remove unsupported installation material, supply and sizing claims. Existing specialty route names were retained for native-locale route coverage.

## Validation results

All validation ran on the active branch. `npm run build` ran the repository's complete prebuild gate and completed successfully.

- `npm run type-check` — passed.
- `npm run test:estimators` — passed: **321,327 assertions, 0 failures**.
- `npm run validate:blogs` — passed: 206 published topics / 618 localized articles. It reports 9 metadata-length warnings on unrelated CCTV articles; no Aircon blog validation errors.
- `npm run audit:specialty-coverage` — passed: 231 subservices across 28 services; 0 orphan keys.
- `npm run audit:specialty-locale` — passed: 213 specialties × Malay/Chinese (426 native blocks).
- `npm run audit:service-i18n` — passed: 28 localized hubs with matching subservice arrays.
- `npm run audit:problem-i18n` — passed: 71 indexable URLs × Malay/Chinese, with no native-content gaps, English leaks or duplicate FAQs.
- Production prebuild audits passed, including rate/localization integrity, content parity, estimator tests and security checks.
- `npm run build` — passed. Next.js emitted its existing warning that a page using the Edge runtime cannot be statically generated.
- Generated HTML smoke checks: Malay and Chinese installation calculators no longer contain the legacy included-material, equipment-exclusion or RM259/RM377 claims. Chinese BTU calculator no longer contains the simplified 60/600 BTU or HP-recommendation claims.
- Generated HTML smoke checks across all 9 Aircon symptom pages × English/Malay/Chinese (27 pages) found no obsolete RM129/RM156/RM455/RM1,040/RM114 repair assumptions or sampled symptom-to-diagnosis claims. Localized problem-body cost details now require assessment and written scope confirmation instead of assigning a repair price or component fault from symptoms.

The localized installation calculator problem was traced to the calculator's old detail content in `config/tools-data.ts`, not just the Malay/Chinese page-level copy. It has been replaced and verified in built English/Malay/Chinese output. The removed equipment recommendation in the size tools is likewise verified in generated Chinese output.

## Follow-up rate and content audit — 6 December 2026

Compared the approved `Price List`, `Bulk & Discounts` and `Notes` tabs against the Aircon catalog, service/cost content, FAQs, blogs, localized copies and generated AI files. The active price rows and the product-facing pricing content match, including the cassette overhaul split: RM1,250 at 4.0–4.5 HP and RM1,300 at 5.0–6.0 HP. Blogs explain how to use the rate card and refer to current price tables rather than duplicating a competing set of rates; published refrigerant rates remain RM2.50/PSI for R22, RM3.00/PSI for R32 and R410A, and RM120/job for leak detection.

Two cleanup items were found and fixed:

- The Google Sheet's older `Notes!B10` overhaul note still said both large cassette bands were RM1,250 and incorrectly implied both rates equal the sum of components. It now reflects the current approved package rows: RM1,250 (4.0–4.5 HP) and RM1,300 (5.0–6.0 HP), with the upper two bands explicitly noted as owner-set package figures.
- AI context generation prepended “from” to an Aircon `startPrice` that already contained “From”, creating “from From RM 120” in `/llms.txt`, `/aeo-faq.txt` and the Aircon estimator entry. `scripts/generate-ai-context.ts` now strips a leading “From” before adding the sentence prefix; generated AI files were rebuilt and checked.
- Found a stale base English FAQ in `config/tools-data.ts` that mapped “not cold” to gas, leaking/smell to cleaning, and “not turning on” to repair. The active English and localized tool copy already routes to inspection, but the dormant source FAQ contradicted the no-diagnosis-from-symptoms rule. Replaced it with assessment-first guidance and corrected the related booking/price answers.

Follow-up validation: `npm run build` passed (including its full prebuild audits and 321,327 estimator assertions); `npm run type-check`, `npm run audit:price-i18n`, `npm run audit:service-i18n` and `npm run audit:trilingual-leak` passed. Build reports the existing Edge-runtime static-generation warning; blog validation also reports the same 9 unrelated CCTV metadata-length warnings. Re-read `Notes!A10:B10` after the sheet edit to confirm the corrected source note.

### Trilingual URL coverage follow-up

The Aircon installation-cluster localization gap is now closed. The five pages each have EN/MS/ZH URLs under `/services/aircon/`, `/ms/services/aircon/` and `/zh/services/aircon/`; all 15 URLs are in the sitemap. Sitemap total increased from 4,029 to **4,039 indexable URLs**. Production build output confirmed all ten new localized pages render static HTML; checks verified native Malay and Chinese headings and scope guidance in every page. The current sitemap contains 45 Aircon service/cluster URLs and 61 CCTV service URLs; CCTV's 18 detail pages and service hubs are already present in all three languages.
