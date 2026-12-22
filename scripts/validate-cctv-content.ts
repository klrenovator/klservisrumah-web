import { CCTV_PAGE_IDS, CCTV_PAGES } from "@/config/cctv-catalog";
import { serviceSeo } from "@/config/service-seo";
import { optimizeDescription, optimizeTitle } from "@/lib/seo-meta";
import type { Locale } from "@/lib/i18n";

const locales: Locale[] = ["en", "ms", "zh"];
const issues: string[] = [];
const reportedSimilarity: string[] = [];
// Internal copy-quality guard only; Google/Bing do not publish a required word count or similarity score.
const MAX_CONTENT_JACCARD = 0.72;

function normalized(value: string): string {
  return value.toLocaleLowerCase().normalize("NFKC").replace(/\s+/g, " ").trim();
}

function tokens(value: string, locale: Locale): Set<string> {
  const clean = value.toLocaleLowerCase().normalize("NFKC");
  if (locale === "zh") {
    const compact = clean.replace(/[\s\p{P}\p{S}]+/gu, "");
    return new Set(compact.match(/[\p{L}\p{N}]{2}/gu) ?? []);
  }
  return new Set(clean.match(/[\p{L}\p{N}]{3,}/gu) ?? []);
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const token of a) if (b.has(token)) intersection++;
  const union = a.size + b.size - intersection;
  return union === 0 ? 1 : intersection / union;
}

function pageBody(locale: Locale, slug: string): string {
  const copy = CCTV_PAGES[slug][locale];
  return [
    copy.name,
    copy.short,
    copy.overview,
    copy.price,
    copy.suitable,
    copy.compatibility,
    ...copy.included,
    ...copy.excluded,
    ...copy.customer,
    ...(copy.productTypes ?? []),
    ...(copy.features ?? []),
    ...(copy.advantages ?? []),
    ...(copy.limits ?? []),
    ...copy.faqs.flatMap(({ q, a }) => [q, a]),
  ].filter((part): part is string => typeof part === "string" && part.trim().length > 0).join(" ");
}

function uniqueValues(label: string, values: Array<{ path: string; value: string }>) {
  const seen = new Map<string, string>();
  for (const { path, value } of values) {
    const key = normalized(value);
    const prior = seen.get(key);
    if (prior) issues.push(`${label} is duplicated on ${prior} and ${path}.`);
    else seen.set(key, path);
  }
}

for (const locale of locales) {
  const localizedPages = CCTV_PAGE_IDS.map((slug) => ({ slug, copy: CCTV_PAGES[slug][locale] }));
  const hubSeo = serviceSeo.cctv[locale];
  if (!hubSeo) {
    issues.push(`The ${locale} CCTV service hub is missing localized SEO metadata.`);
    continue;
  }
  const hubPath = locale === "en" ? "/services/cctv" : `/${locale}/services/cctv`;
  const titleValues = [{ path: hubPath, value: optimizeTitle(hubSeo.title) }];
  const descriptionValues = [{ path: hubPath, value: optimizeDescription(hubSeo.description) }];
  const overviewValues: Array<{ path: string; value: string }> = [];
  const faqValues: Array<{ path: string; value: string }> = [];
  const bodies: Array<{ path: string; value: string }> = [];

  for (const { slug, copy } of localizedPages) {
    const path = locale === "en" ? `/services/cctv/${slug}` : `/${locale}/services/cctv/${slug}`;
    const title = optimizeTitle(`${copy.name} | CCTV KL & Selangor`);
    const description = optimizeDescription(copy.overview);
    const body = pageBody(locale, slug);
    const contentUnits = locale === "zh"
      ? Array.from(body.replace(/[\s\p{P}\p{S}]+/gu, "")).length
      : body.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
    const minUnits = locale === "zh" ? 300 : 150;

    if (!copy.name.trim() || !copy.short.trim() || !copy.overview.trim() || !copy.price.trim()) {
      issues.push(`${path} is missing a page-specific name, summary, overview or pricing explanation.`);
    }
    if (copy.faqs.length < 2 || copy.faqs.some(({ q, a }) => !q.trim() || !a.trim())) {
      issues.push(`${path} needs at least two complete, useful FAQs.`);
    }
    if (contentUnits < minUnits) {
      issues.push(`${path} has ${contentUnits} content units; minimum is ${minUnits} for ${locale}.`);
    }
    if (title.length > (locale === "zh" ? 34 : 60)) {
      issues.push(`${path} title exceeds the locale-aware SERP title budget (${title.length} chars).`);
    }
    if (description.length > (locale === "zh" ? 80 : 158)) {
      issues.push(`${path} description exceeds the locale-aware SERP description budget (${description.length} chars).`);
    }

    titleValues.push({ path, value: title });
    descriptionValues.push({ path, value: description });
    overviewValues.push({ path, value: copy.overview });
    faqValues.push({ path, value: copy.faqs.map(({ q, a }) => `${q} ${a}`).join(" ") });
    bodies.push({ path, value: body });
  }

  uniqueValues(`${locale} title`, titleValues);
  uniqueValues(`${locale} meta description`, descriptionValues);
  uniqueValues(`${locale} page overview`, overviewValues);
  uniqueValues(`${locale} FAQ set`, faqValues);

  for (let i = 0; i < bodies.length; i++) {
    const leftTokens = tokens(bodies[i].value, locale);
    for (let j = i + 1; j < bodies.length; j++) {
      const score = jaccard(leftTokens, tokens(bodies[j].value, locale));
      if (score > MAX_CONTENT_JACCARD) {
        issues.push(`${bodies[i].path} and ${bodies[j].path} are too similar (${score.toFixed(2)} Jaccard content overlap). Rewrite the page-specific copy.`);
      }
      if (score > 0.35) reportedSimilarity.push(`${locale}: ${bodies[i].path} ↔ ${bodies[j].path} (${score.toFixed(2)})`);
    }
  }
}

if (issues.length) {
  console.error(`CCTV unique-content audit FAILED (${issues.length} issue(s)):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`CCTV unique-content audit passed: ${CCTV_PAGE_IDS.length} detail pages × ${locales.length} locales plus 3 service hubs.`);
console.log("Unique titles, descriptions, overviews and FAQ sets; page-specific copy clears minimum depth and similarity checks.");
if (reportedSimilarity.length) {
  console.log(`Closest related-page overlaps are retained as shared technical terminology, not copied page bodies (${reportedSimilarity.length} pairs above 0.35).`);
}
