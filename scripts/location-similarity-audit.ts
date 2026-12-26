import fs from "node:fs";
import path from "node:path";

const appRoot = path.resolve(process.cwd(), ".next/server/app");
const threshold = 0.7;
const shingleSize = 5;

type Page = {
  file: string;
  place: string;
  service: string;
  shingles: Set<string>;
  contextShingles: Set<string>;
};
type Result = { score: number; left: string; right: string };

function walk(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : entry.name.endsWith(".html") ? [target] : [];
  });
}

function visibleTokens(file: string, contextOnly = false) {
  let html = fs.readFileSync(file, "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (main) html = main[1];
  if (contextOnly) {
    const markedContext = html.match(/<section\b[^>]*data-location-context=["']true["'][^>]*>[\s\S]*?<\/section>/i);
    if (markedContext) html = markedContext[0];
    // Location-vs-location comparison should measure authored planning copy,
    // not identical service catalogs, price tables or site-wide chrome.
    const headings = [...html.matchAll(/<h2\b[^>]*>[\s\S]*?<\/h2>/gi)];
    const contextIndex = headings.findIndex((heading) => {
      const text = heading[0].replace(/<[^>]+>/g, " ").toLowerCase();
      return text.includes("planning ") || text.includes("property context");
    });
    if (contextIndex >= 0) {
      const start = headings[contextIndex].index ?? 0;
      const end = contextIndex + 1 < headings.length
        ? headings[contextIndex + 1].index ?? html.length
        : html.length;
      html = html.slice(start, end);
    }
  }
  html = html
    .replace(/<(script|style|svg|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:nbsp|amp|quot|#39|#x27);/gi, " ")
    .toLowerCase();
  return html.match(/[\p{L}\p{N}]+/gu) ?? [];
}

function shingles(file: string, contextOnly = false) {
  const tokens = visibleTokens(file, contextOnly);
  const result = new Set<string>();
  for (let index = 0; index <= tokens.length - shingleSize; index += 1) {
    result.add(tokens.slice(index, index + shingleSize).join("\u0001"));
  }
  return result;
}

function jaccard(left: Set<string>, right: Set<string>) {
  const smaller = left.size <= right.size ? left : right;
  const larger = smaller === left ? right : left;
  let intersection = 0;
  for (const value of smaller) if (larger.has(value)) intersection += 1;
  return intersection / (left.size + right.size - intersection);
}

function groupBy(pages: Page[], key: (page: Page) => string) {
  const groups = new Map<string, Page[]>();
  for (const page of pages) groups.set(key(page), [...(groups.get(key(page)) ?? []), page]);
  return groups;
}

function auditGroups(groups: Map<string, Page[]>, compareLocalContext = false): Result {
  let highest: Result = { score: 0, left: "", right: "" };
  for (const pages of groups.values()) {
    for (let left = 0; left < pages.length; left += 1) {
      for (let right = left + 1; right < pages.length; right += 1) {
        const leftText = compareLocalContext ? pages[left].contextShingles : pages[left].shingles;
        const rightText = compareLocalContext ? pages[right].contextShingles : pages[right].shingles;
        const score = jaccard(leftText, rightText);
        if (score > highest.score) highest = { score, left: pages[left].file, right: pages[right].file };
      }
    }
  }
  return highest;
}

const files = walk(appRoot);
const areaService: Page[] = [];
const areaSpecialty: Page[] = [];
const nearMe: Page[] = [];
const suburbService: Page[] = [];
for (const file of files) {
  const relative = path.relative(appRoot, file).replaceAll(path.sep, "/");
  const locale = relative.startsWith("ms/") ? "ms" : relative.startsWith("zh/") ? "zh" : "en";
  const routePath = relative.replace(/^(?:ms|zh)\//, "");
  let match = routePath.match(/^areas\/([^/]+)\/([^/]+)\/([^/]+)\.html$/);
  if (match) areaSpecialty.push({
    file: relative,
    place: match[1],
    service: `${locale}/${match[2]}/${match[3]}`,
    shingles: shingles(file),
    contextShingles: shingles(file, true)
  });
  match = relative.match(/^areas\/([^/]+)\/([^/]+)\.html$/);
  if (match) areaService.push({
    file: relative,
    place: match[1],
    service: match[2],
    shingles: shingles(file),
    contextShingles: shingles(file, true)
  });
  match = relative.match(/^areas\/([^/]+)\/([^/]+)\/near-me\.html$/);
  if (match) nearMe.push({
    file: relative,
    place: match[1],
    service: match[2],
    shingles: shingles(file),
    contextShingles: shingles(file, true)
  });
  match = relative.match(/^suburbs\/([^/]+)\/([^/]+)\.html$/);
  if (match) suburbService.push({
    file: relative,
    place: match[1],
    service: match[2],
    shingles: shingles(file),
    contextShingles: shingles(file, true)
  });
}

const audits = [
  ["area-service across areas (local context)", auditGroups(groupBy(areaService, (page) => page.service), true)],
  ["area-specialty across areas (local context)", auditGroups(groupBy(areaSpecialty, (page) => page.service), true)],
  ["area-service across services (full page)", auditGroups(groupBy(areaService, (page) => page.place))],
  ["suburb-service across suburbs (local context)", auditGroups(groupBy(suburbService, (page) => page.service), true)],
  ["suburb-service across services (full page)", auditGroups(groupBy(suburbService, (page) => page.place))]
] as const;

console.log(`Location similarity audit: ${areaService.length} area-service, ${areaSpecialty.length} area-specialty, ${nearMe.length} near-me and ${suburbService.length} suburb-service pages.`);
console.log(`Metric: Jaccard similarity of normalized ${shingleSize}-word shingles; location comparisons use the local-planning section, while service comparisons use the full page. Required maximum < ${(threshold * 100).toFixed(0)}%.`);

// BP-1 phase 1 retired all 1,073 `/areas/<a>/<s>/near-me` pages (301 → parent).
// Their similarity layers are therefore gone from the corpus; assert that rather
// than quietly printing a meaningless "0.0% max ( ↔ )".
if (nearMe.length !== 0) {
  console.error(`✖ ${nearMe.length} /areas/*/*/near-me pages are still being generated — BP-1 phase 1 regression.`);
  process.exit(1);
}
console.log("  near-me layer: 0 pages (BP-1 phase 1 — consolidated into /areas/<area>/<svc>)");

let failed = false;
for (const [label, result] of audits) {
  console.log(`  ${label}: ${(result.score * 100).toFixed(1)}% max (${result.left} ↔ ${result.right})`);
  if (result.score >= threshold) failed = true;
}
if (failed) {
  console.error(`✖ Location similarity threshold failed (maximum must be below ${(threshold * 100).toFixed(0)}%).`);
  process.exit(1);
}
console.log("✓ Every measured location-page layer is below the 70% similarity threshold.");
