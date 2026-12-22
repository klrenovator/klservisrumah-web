/**
 * Specialty coverage gate — 100% native MS/ZH coverage of all subservices.
 *
 * `validate-specialty-locale.ts` gates the *quality* of each authored block;
 * this companion gates *coverage*: every subService in `services-data` must
 * have a matching native MS/ZH page. Most services use `specialtyLocaleContent`
 * (keyed `<service>/<slug>`); CCTV uses its dedicated localized catalog. No
 * specialty key may exist without a matching subService/catalog page (orphan
 * key — dead data and often a symptom of a renamed route).
 *
 * Run via `npm run prebuild` (after audit:specialty-locale).
 */
import { servicesData } from "@/config/services-data";
import { specialtyLocaleContent } from "@/config/specialty-locale-content";
import { CCTV_PAGE_IDS } from "@/config/cctv-catalog";
import { slugify } from "@/lib/utils";

const issues: string[] = [];
const validKeys = new Set<string>();

for (const [slug, service] of Object.entries(servicesData)) {
  if (slug === "cctv") {
    for (const pageSlug of CCTV_PAGE_IDS) validKeys.add(`cctv/${pageSlug}`);
    continue;
  }
  for (const sub of service.subServices) {
    const key = `${slug}/${slugify(sub.name)}`;
    validKeys.add(key);
    if (!specialtyLocaleContent[key]) {
      issues.push(`missing specialty-locale entry: ${key} (subservice "${sub.name}" has no native MS/ZH page)`);
    }
  }
}

for (const key of Object.keys(specialtyLocaleContent)) {
  if (!validKeys.has(key)) issues.push(`orphan specialty-locale key: ${key} (no matching subService — dead data or renamed subservice)`);
}

if (issues.length > 0) {
  console.error(`\nSpecialty coverage validation FAILED with ${issues.length} issue(s):\n`);
  for (const issue of issues) console.error(`  - ${issue}`);
  process.exit(1);
}

console.log(
  `Specialty coverage OK: all ${validKeys.size} subservices across ${Object.keys(servicesData).length} services have ` +
    `native MS/ZH specialty pages; 0 orphan keys (${Object.keys(specialtyLocaleContent).length} authored entries).`,
);
