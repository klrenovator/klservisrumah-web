import fs from "node:fs";
import path from "node:path";
import sitemap from "../app/(en)/sitemap.ts";
import { areaPages } from "../config/area-data.ts";
import { suburbPages } from "../config/suburb-data.ts";
import { servicesData } from "../config/services-data.ts";
import { hasAreaTwin } from "../lib/bp1-consolidation.ts";
import { LOCATION_LOCALE_SERVICE_SLUGS, locationLanguageUrls } from "../lib/location-localized-routes.ts";
import { AREA_PARENT_BY_SLUG, LOCATION_HIERARCHY_ROOTS, STANDALONE_SUBURB_PARENT_BY_SLUG } from "../config/location-hierarchy.ts";
import { LOCATION_INTENT_SLUGS, locationIntentLanguageUrls } from "../lib/location-intent-routes.ts";
import { AREA_SPECIALTY_ROUTE_MATRIX, AREA_SPECIALTY_ROUTE_COUNT } from "../config/area-specialty-route-matrix.ts";
import { areaSpecialtyLanguageUrls } from "../lib/location-subservice-routes.ts";

const root = process.cwd();
const entries = sitemap();
const byUrl = new Map(entries.map((entry) => [new URL(entry.url).pathname, entry]));
const fail = (message: string) => {
  console.error(`❌ ${message}`);
  process.exitCode = 1;
};
const ok = (message: string) => console.log(`✅ ${message}`);

function expectCluster(paths: { en: string; ms: string; zh: string }, label: string) {
  for (const [locale, url] of Object.entries(paths)) {
    const entry = byUrl.get(url);
    if (!entry) {
      fail(`${label}: missing sitemap URL ${url}`);
      continue;
    }
    const languages = entry.alternates?.languages as Record<string, string> | undefined;
    const expected = {
      "en-MY": paths.en,
      "ms-MY": paths.ms,
      "zh-MY": paths.zh,
      "x-default": paths.en,
    };
    for (const [lang, expectedPath] of Object.entries(expected)) {
      const actual = languages?.[lang];
      if (!actual || new URL(actual).pathname !== expectedPath) {
        fail(`${label} (${locale}): ${lang} should point to ${expectedPath}; got ${actual ?? "none"}`);
      }
    }
  }
}

const directoryCluster = { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" };
expectCluster(directoryCluster, "Area directory");

for (const area of areaPages) {
  expectCluster(locationLanguageUrls("areas", area.slug), `Area hub ${area.slug}`);
  for (const serviceSlug of LOCATION_LOCALE_SERVICE_SLUGS) {
    if (!servicesData[serviceSlug]) fail(`Unknown localized location service: ${serviceSlug}`);
    expectCluster(locationLanguageUrls("areas", area.slug, serviceSlug), `${area.slug}/${serviceSlug}`);
  }
  for (const [serviceSlug, subserviceSlugs] of Object.entries(AREA_SPECIALTY_ROUTE_MATRIX)) {
    for (const subserviceSlug of subserviceSlugs) {
      expectCluster(
        areaSpecialtyLanguageUrls(area.slug, serviceSlug, subserviceSlug),
        `${area.slug}/${serviceSlug}/${subserviceSlug}`,
      );
    }
  }
}

const standaloneSuburbs = suburbPages.filter((suburb) => !hasAreaTwin(suburb.slug));
const areaSlugs = new Set(areaPages.map((area) => area.slug));
const rootSlugs = new Set(LOCATION_HIERARCHY_ROOTS);
for (const slug of areaSlugs) {
  const parent = AREA_PARENT_BY_SLUG[slug];
  if (!parent) fail(`Area hierarchy missing parent for ${slug}`);
  else if (!areaSlugs.has(parent)) fail(`Area hierarchy parent ${parent} for ${slug} is not an existing area URL`);
}
for (const slug of Object.keys(AREA_PARENT_BY_SLUG)) {
  if (!areaSlugs.has(slug)) fail(`Area hierarchy contains unknown location ${slug}`);
}
for (const root of rootSlugs) {
  if (!areaSlugs.has(root) || AREA_PARENT_BY_SLUG[root] !== root) fail(`Hierarchy root ${root} must map to its own existing area hub`);
}
const standaloneSlugs = new Set(standaloneSuburbs.map((suburb) => suburb.slug));
for (const slug of standaloneSlugs) {
  if (!(slug in STANDALONE_SUBURB_PARENT_BY_SLUG)) fail(`Standalone suburb hierarchy missing parent entry for ${slug}`);
}
for (const [slug, parent] of Object.entries(STANDALONE_SUBURB_PARENT_BY_SLUG)) {
  if (!standaloneSlugs.has(slug)) fail(`Suburb hierarchy contains a non-standalone or unknown slug: ${slug}`);
  if (parent && !areaSlugs.has(parent)) fail(`Suburb hierarchy parent ${parent} for ${slug} is not an existing area URL`);
}

for (const suburb of standaloneSuburbs) {
  for (const serviceSlug of LOCATION_LOCALE_SERVICE_SLUGS) {
    expectCluster(locationLanguageUrls("suburbs", suburb.slug, serviceSlug), `${suburb.slug}/${serviceSlug}`);
  }
  for (const intentSlug of LOCATION_INTENT_SLUGS) {
    expectCluster(locationIntentLanguageUrls("suburbs", suburb.slug, intentSlug), `${suburb.slug}/${intentSlug}`);
  }
}
for (const area of areaPages) {
  for (const intentSlug of LOCATION_INTENT_SLUGS) {
    expectCluster(locationIntentLanguageUrls("areas", area.slug, intentSlug), `${area.slug}/${intentSlug}`);
  }
}

const expectedLocalizedPaths = new Set<string>(["/ms/areas", "/zh/areas"]);
for (const area of areaPages) {
  expectedLocalizedPaths.add(`/ms/areas/${area.slug}`);
  expectedLocalizedPaths.add(`/zh/areas/${area.slug}`);
  for (const serviceSlug of LOCATION_LOCALE_SERVICE_SLUGS) {
    expectedLocalizedPaths.add(`/ms/areas/${area.slug}/${serviceSlug}`);
    expectedLocalizedPaths.add(`/zh/areas/${area.slug}/${serviceSlug}`);
  }
  for (const [serviceSlug, subserviceSlugs] of Object.entries(AREA_SPECIALTY_ROUTE_MATRIX)) {
    for (const subserviceSlug of subserviceSlugs) {
      expectedLocalizedPaths.add(`/ms/areas/${area.slug}/${serviceSlug}/${subserviceSlug}`);
      expectedLocalizedPaths.add(`/zh/areas/${area.slug}/${serviceSlug}/${subserviceSlug}`);
    }
  }
  for (const intentSlug of LOCATION_INTENT_SLUGS) {
    expectedLocalizedPaths.add(`/ms/areas/${area.slug}/${intentSlug}`);
    expectedLocalizedPaths.add(`/zh/areas/${area.slug}/${intentSlug}`);
  }
}
for (const suburb of standaloneSuburbs) {
  for (const serviceSlug of LOCATION_LOCALE_SERVICE_SLUGS) {
    expectedLocalizedPaths.add(`/ms/suburbs/${suburb.slug}/${serviceSlug}`);
    expectedLocalizedPaths.add(`/zh/suburbs/${suburb.slug}/${serviceSlug}`);
  }
  for (const intentSlug of LOCATION_INTENT_SLUGS) {
    expectedLocalizedPaths.add(`/ms/suburbs/${suburb.slug}/${intentSlug}`);
    expectedLocalizedPaths.add(`/zh/suburbs/${suburb.slug}/${intentSlug}`);
  }
}

const actualLocalizedLocationPaths = new Set(
  entries.map((entry) => new URL(entry.url).pathname).filter((pathname) => /^\/(ms|zh)\/(areas|suburbs)(\/|$)/.test(pathname)),
);
for (const pathname of expectedLocalizedPaths) {
  if (!actualLocalizedLocationPaths.has(pathname)) fail(`Localized location URL missing from sitemap: ${pathname}`);
}
for (const pathname of actualLocalizedLocationPaths) {
  if (!expectedLocalizedPaths.has(pathname)) fail(`Unexpected localized location URL in sitemap: ${pathname}`);
}

const expectedCount = 2 + areaPages.length * 2 + areaPages.length * LOCATION_LOCALE_SERVICE_SLUGS.length * 2 + standaloneSuburbs.length * LOCATION_LOCALE_SERVICE_SLUGS.length * 2 + areaPages.length * AREA_SPECIALTY_ROUTE_COUNT * 2 + (areaPages.length + standaloneSuburbs.length) * LOCATION_INTENT_SLUGS.length * 2;
if (actualLocalizedLocationPaths.size !== expectedCount) {
  fail(`Expected ${expectedCount} localized location URLs, found ${actualLocalizedLocationPaths.size}`);
}

const locationsBySlug = new Map<string, { lat: number; lng: number }>([
  ...areaPages.map((area) => [area.slug, { lat: area.lat, lng: area.lng }] as const),
  ...standaloneSuburbs.map((suburb) => [suburb.slug, { lat: suburb.lat, lng: suburb.lng }] as const),
]);
const distanceKm = (from: { lat: number; lng: number }, to: { lat: number; lng: number }) => {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = radians(to.lat - from.lat);
  const dLng = radians(to.lng - from.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
const parentDistances: { child: string; parent: string; km: number }[] = [];
for (const [childSlug, parentSlug] of [
  ...Object.entries(AREA_PARENT_BY_SLUG).filter(([slug, parent]) => slug !== parent),
  ...Object.entries(STANDALONE_SUBURB_PARENT_BY_SLUG).filter(([, parent]) => Boolean(parent)) as [string, string][],
]) {
  const child = locationsBySlug.get(childSlug);
  const parent = locationsBySlug.get(parentSlug);
  if (!child || !parent) {
    fail(`Missing coordinates for hierarchy pair ${childSlug} → ${parentSlug}`);
    continue;
  }
  parentDistances.push({ child: childSlug, parent: parentSlug, km: distanceKm(child, parent) });
}
const maxParentDistance = Math.max(0, ...parentDistances.map((item) => item.km));
const farthestPairs = parentDistances.filter((item) => item.km >= 10);

const twins = new Set(suburbPages.filter((suburb) => hasAreaTwin(suburb.slug)).map((suburb) => suburb.slug));
for (const slug of twins) {
  for (const locale of ["ms", "zh"]) {
    for (const serviceSlug of [...LOCATION_LOCALE_SERVICE_SLUGS, ...LOCATION_INTENT_SLUGS]) {
      if (byUrl.has(`/${locale}/suburbs/${slug}/${serviceSlug}`)) fail(`Twin suburb route must not be published: /${locale}/suburbs/${slug}/${serviceSlug}`);
    }
  }
}

const middleware = fs.readFileSync(path.join(root, "middleware.ts"), "utf8");
for (const tree of ["/ms/areas", "/zh/areas", "/ms/suburbs", "/zh/suburbs"]) {
  if (!middleware.includes(`"${tree}"`)) fail(`Middleware locale allowlist missing ${tree}`);
}

for (const relative of [
  "app/(ms)/ms/areas/page.tsx",
  "app/(ms)/ms/areas/[slug]/page.tsx",
  "app/(ms)/ms/areas/[slug]/[serviceSlug]/page.tsx",
  "app/(ms)/ms/suburbs/[slug]/[serviceSlug]/page.tsx",
  "app/(zh)/zh/areas/page.tsx",
  "app/(zh)/zh/areas/[slug]/page.tsx",
  "app/(zh)/zh/areas/[slug]/[serviceSlug]/page.tsx",
  "app/(zh)/zh/suburbs/[slug]/[serviceSlug]/page.tsx",
]) {
  if (!fs.existsSync(path.join(root, relative))) fail(`Localized location route file missing: ${relative}`);
}
for (const locale of ["(en)", "(ms)", "(zh)"]) {
  const prefix = locale === "(en)" ? "" : locale.slice(1, -1) + "/";
  for (const kind of ["areas", "suburbs"]) {
    for (const intentSlug of LOCATION_INTENT_SLUGS) {
      const relative = `app/${locale}/${prefix}${kind}/[slug]/${intentSlug}/page.tsx`;
      if (!fs.existsSync(path.join(root, relative))) fail(`Location-intent route file missing: ${relative}`);
    }
  }
}

if (process.exitCode) {
  console.error("\nLocation locale route audit failed.");
} else {
  ok(`Location locale clusters valid: ${areaPages.length} area hubs, ${areaPages.length * LOCATION_LOCALE_SERVICE_SLUGS.length} existing area-service pairs, ${areaPages.length * AREA_SPECIALTY_ROUTE_COUNT} curated area-specialty pairs, ${standaloneSuburbs.length * LOCATION_LOCALE_SERVICE_SLUGS.length} existing standalone-suburb pairs, and ${(areaPages.length + standaloneSuburbs.length) * LOCATION_INTENT_SLUGS.length} dedicated intent/location pairs.`);
  ok(`${actualLocalizedLocationPaths.size} localized URLs are listed, with reciprocal EN/MS/ZH sitemap alternates; area/suburb twin redirects remain excluded.`);
  ok(`Navigation hierarchy covers ${areaSlugs.size} area hubs and ${standaloneSlugs.size} standalone suburbs; maximum parent/child coordinate distance is ${maxParentDistance.toFixed(1)} km.`);
  if (farthestPairs.length > 0) {
    console.warn(`ℹ️ Coordinate-distance review candidates (not boundary failures): ${farthestPairs.map((item) => `${item.child} → ${item.parent} (${item.km.toFixed(1)} km)`).join(", ")}`);
  }
  console.warn("ℹ️ Coordinate proximity is only a grouping sanity check, not proof of municipal boundaries. Office locations are not modeled; service coverage is across the listed areas, while exact-address details support dispatch planning.");
}
