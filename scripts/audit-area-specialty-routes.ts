import sitemap from "../app/(en)/sitemap.ts";
import { areaPages } from "../config/area-data.ts";
import { servicesData } from "../config/services-data.ts";
import { getSpecialtyLocaleContent } from "../config/specialty-locale-content.ts";
import { AREA_SPECIALTY_ROUTE_MATRIX, AREA_SPECIALTY_ROUTE_COUNT } from "../config/area-specialty-route-matrix.ts";
import { areaSpecialtyStaticParams, resolveAreaSpecialty, UNSUPPORTED_CLAIM_PATTERNS } from "../lib/area-specialty-page-data.ts";
import { areaSpecialtyLanguageUrls } from "../lib/location-subservice-routes.ts";
import { slugify } from "../lib/utils.ts";

const failures: string[] = [];
const fail = (message: string) => failures.push(message);
const areaSlugs = new Set(areaPages.map((area) => area.slug));
const paramRows = areaSpecialtyStaticParams();
const expectedUrlPaths = new Set<string>();
const entries = sitemap();
const sitemapByPath = new Map(entries.map((entry) => [new URL(entry.url).pathname, entry]));

if (areaPages.length !== 37) fail(`Expected 37 area hubs, found ${areaPages.length}`);
if (AREA_SPECIALTY_ROUTE_COUNT !== 59) fail(`Expected 59 curated specialties, found ${AREA_SPECIALTY_ROUTE_COUNT}`);
if (paramRows.length !== areaPages.length * AREA_SPECIALTY_ROUTE_COUNT) {
  fail(`Static params should contain ${areaPages.length * AREA_SPECIALTY_ROUTE_COUNT} area/specialty pairs; found ${paramRows.length}`);
}

for (const [serviceSlug, subserviceSlugs] of Object.entries(AREA_SPECIALTY_ROUTE_MATRIX)) {
  const service = servicesData[serviceSlug];
  if (!service) {
    fail(`Unknown service in route matrix: ${serviceSlug}`);
    continue;
  }
  if (new Set(subserviceSlugs).size !== subserviceSlugs.length) fail(`Duplicate specialty slug under ${serviceSlug}`);

  for (const subserviceSlug of subserviceSlugs) {
    const sub = service.subServices.find((item) => slugify(item.name) === subserviceSlug);
    if (!sub) fail(`Unknown specialty slug: ${serviceSlug}/${subserviceSlug}`);
    for (const locale of ["ms", "zh"] as const) {
      if (!getSpecialtyLocaleContent(serviceSlug, subserviceSlug, locale)) {
        fail(`Missing native ${locale} specialty content: ${serviceSlug}/${subserviceSlug}`);
      }
    }
    if (/fire.?rated|locksmith|smart.?lock/i.test(`${serviceSlug}/${subserviceSlug}`)) {
      fail(`Excluded service entered the area specialty matrix: ${serviceSlug}/${subserviceSlug}`);
    }
  }
}

for (const area of areaPages) {
  for (const [serviceSlug, subserviceSlugs] of Object.entries(AREA_SPECIALTY_ROUTE_MATRIX)) {
    for (const subserviceSlug of subserviceSlugs) {
      for (const locale of ["en", "ms", "zh"] as const) {
        const data = resolveAreaSpecialty({ areaSlug: area.slug, serviceSlug, subserviceSlug }, locale);
        if (!data) {
          fail(`Could not resolve ${locale} page copy: ${area.slug}/${serviceSlug}/${subserviceSlug}`);
          continue;
        }
        const copy = data.content;
        const visibleText = [
          copy.name,
          copy.tagline,
          copy.description,
          ...copy.highlights,
          ...copy.process.flatMap((step) => [step.title, step.desc]),
          ...copy.faqs.flatMap((faq) => [faq.q, faq.a]),
        ];
        if (visibleText.some((value) => UNSUPPORTED_CLAIM_PATTERNS[locale].some((pattern) => pattern.test(value)))) {
          fail(`Unverified warranty/credential/availability/performance language remains in ${locale} copy: ${area.slug}/${serviceSlug}/${subserviceSlug}`);
        }
      }
    }
  }
}

for (const row of paramRows) {
  if (!areaSlugs.has(row.areaSlug)) fail(`Unknown area in static params: ${row.areaSlug}`);
  const expectedKey = `${row.areaSlug}/${row.serviceSlug}/${row.subserviceSlug}`;
  if (!AREA_SPECIALTY_ROUTE_MATRIX[row.serviceSlug as keyof typeof AREA_SPECIALTY_ROUTE_MATRIX]?.includes(row.subserviceSlug as never)) {
    fail(`Static param not present in approved matrix: ${expectedKey}`);
  }
  const urls = areaSpecialtyLanguageUrls(row.areaSlug, row.serviceSlug, row.subserviceSlug);
  for (const path of Object.values(urls)) expectedUrlPaths.add(path);
}

const actualNewPaths = new Set(
  entries
    .map((entry) => new URL(entry.url).pathname)
    .filter((pathname) => /^\/(?:ms\/|zh\/)?areas\/[^/]+\/[^/]+\/[^/]+$/.test(pathname)),
);
const expectedUniquePaths = new Set<string>(expectedUrlPaths);
for (const path of expectedUniquePaths) {
  const entry = sitemapByPath.get(path);
  if (!entry) {
    fail(`New area specialty URL missing from sitemap: ${path}`);
    continue;
  }
  const normalizedPath = path.replace(/^\/(?:ms|zh)\//, "/");
  const [, , areaSlug, serviceSlug, subserviceSlug] = normalizedPath.split("/");
  const expectedUrls = areaSpecialtyLanguageUrls(areaSlug, serviceSlug, subserviceSlug);
  const alternate = entry.alternates?.languages;
  const expectedAlternates = [
    ["en-MY", expectedUrls.en],
    ["ms-MY", expectedUrls.ms],
    ["zh-MY", expectedUrls.zh],
    ["x-default", expectedUrls.en],
  ] as const;
  for (const [localeKey, expected] of expectedAlternates) {
    const actual = alternate?.[localeKey];
    if (!actual || new URL(actual).pathname !== expected) {
      fail(`${path}: ${localeKey} alternate should target ${expected}`);
    }
  }
}
for (const path of actualNewPaths) {
  if (!expectedUniquePaths.has(path)) fail(`Unexpected area specialty URL in sitemap: ${path}`);
}

const suburbSpecialtyPaths = entries.map((entry) => new URL(entry.url).pathname)
  .filter((pathname) => /^\/suburbs\/[^/]+\/[^/]+\/[^/]+$/.test(pathname));
if (suburbSpecialtyPaths.length > 0) fail(`Standalone suburb specialty URLs were added (${suburbSpecialtyPaths.length}); this rollout is area-only`);

const expectedCount = areaPages.length * AREA_SPECIALTY_ROUTE_COUNT * 3;
if (actualNewPaths.size !== expectedCount) fail(`Expected ${expectedCount} unique EN/MS/ZH area specialty URLs; found ${actualNewPaths.size}`);

if (failures.length) {
  console.error(`✖ Area specialty route audit failed (${failures.length} issues)`);
  for (const item of failures.slice(0, 50)) console.error(`  - ${item}`);
  process.exit(1);
}

console.log(`✓ Area specialty route audit passed: ${areaPages.length} hubs × ${AREA_SPECIALTY_ROUTE_COUNT} specialties × 3 locales = ${expectedCount} URLs.`);
console.log("✓ All candidates resolve to catalog entries with native MS/ZH blocks; sitemap hreflang clusters are reciprocal; no standalone-suburb specialty URLs were added.");
