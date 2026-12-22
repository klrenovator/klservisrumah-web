import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { TOOL_SLUG_I18N, localizedToolContent } from "@/config/tools-i18n";

const origin = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
const generatedPages = path.join(process.cwd(), ".next/server/app/zh/gongju");

type RouteSeo = {
  title: string;
  description: string;
  canonical: string;
  alternates: string[];
  openGraph: string[];
  twitter: string[];
};

function getAttribute(tag: string, name: string): string {
  return tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1] ?? "";
}

function collectTags(html: string, expression: RegExp): string[] {
  return [...html.matchAll(expression)].map((match) => match[0]);
}

function extractSeo(html: string): RouteSeo {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
  const meta = collectTags(head, /<meta\b[^>]*>/g);
  const links = collectTags(head, /<link\b[^>]*>/g);
  return {
    title: head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "",
    description: meta.find((tag) => getAttribute(tag, "name") === "description") ?? "",
    canonical: links.find((tag) => getAttribute(tag, "rel") === "canonical") ?? "",
    alternates: links.filter((tag) => getAttribute(tag, "rel") === "alternate" && getAttribute(tag, "hreflang")),
    openGraph: meta.filter((tag) => getAttribute(tag, "property").startsWith("og:")).sort(),
    twitter: meta.filter((tag) => getAttribute(tag, "name").startsWith("twitter:")).sort(),
  };
}

function extractSchemas(html: string): unknown[] {
  return collectTags(html, /<script\b(?=[^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g)
    .map((tag) => JSON.parse(tag.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")));
}

async function main() {
  const failures: string[] = [];
  const canonicals = new Set<string>();
  const slugs = Object.entries(TOOL_SLUG_I18N.zh);
  assert.equal(slugs.length, 42, "Expected all 42 existing localized Chinese tools in the registry");

  for (const [canonicalSlug, localizedSlug] of slugs) {
    const route = `/zh/gongju/${encodeURIComponent(localizedSlug)}`;
    const response = await fetch(`${origin}${route}`, { redirect: "manual" });
    const html = await response.text();
    const expectedFile = path.join(generatedPages, `${localizedSlug}.html`);
    assert.ok(fs.existsSync(expectedFile), `Missing prerendered reference HTML: ${expectedFile}`);
    const expectedHtml = fs.readFileSync(expectedFile, "utf8");
    const actualSeo = extractSeo(html);
    const expectedSeo = extractSeo(expectedHtml);
    const canonical = getAttribute(actualSeo.canonical, "href");
    const localizedContent = localizedToolContent(canonicalSlug, "zh");
    const routeFailures: string[] = [];

    if (response.status !== 200) routeFailures.push(`HTTP ${response.status}`);
    if (response.headers.has("location")) routeFailures.push(`unexpected redirect to ${response.headers.get("location")}`);
    if (!html.includes(localizedContent.heading) && !html.includes(localizedContent.name)) {
      routeFailures.push("expected Chinese tool content is missing");
    }
    if (html.match(/<html[^>]*lang="([^"]+)"/)?.[1] !== "zh-MY") routeFailures.push("html lang is not zh-MY");
    if (JSON.stringify(actualSeo) !== JSON.stringify(expectedSeo)) routeFailures.push("metadata differs from original static page");
    const actualSchemas = extractSchemas(html);
    if (JSON.stringify(actualSchemas) !== JSON.stringify(extractSchemas(expectedHtml))) {
      routeFailures.push("JSON-LD differs from original static page");
    }
    const schemaText = JSON.stringify(actualSchemas);
    if (!schemaText.includes(localizedContent.name) || !schemaText.includes(localizedContent.heading)) {
      routeFailures.push("JSON-LD does not contain the expected Chinese tool content");
    }
    if (canonical !== `https://www.klservisrumah.my${route}`) routeFailures.push(`unexpected canonical ${canonical}`);
    if (canonicals.has(canonical)) routeFailures.push("canonical URL duplicates another tool page");
    canonicals.add(canonical);

    if (routeFailures.length) failures.push(`${route}: ${routeFailures.join("; ")}`);
    console.log(`${response.status} ${route}`);
  }

  for (const route of [
    "/zh/gongju",
    "/zh/services/cctv",
    "/zh/services/painting",
    "/zh/bo-ke",
    "/zh/chang-jian-wen-ti",
    "/zh/problems/peeling-paint-malaysia",
  ]) {
    const response = await fetch(`${origin}${route}`, { redirect: "manual" });
    const html = await response.text();
    if (response.status !== 200 || response.headers.has("location")) {
      failures.push(`${route}: expected direct HTTP 200; received ${response.status}`);
    }
    if (html.match(/<html[^>]*lang="([^"]+)"/)?.[1] !== "zh-MY") {
      failures.push(`${route}: expected html lang zh-MY`);
    }
    console.log(`${response.status} ${route} (unaffected-route check)`);
  }

  const unknown = await fetch(`${origin}/zh/gongju/%E4%B8%8D%E5%AD%98%E5%9C%A8%E7%9A%84%E5%B7%A5%E5%85%B7`, { redirect: "manual" });
  if (unknown.status !== 404) failures.push(`Unknown tool slug: expected 404, received ${unknown.status}`);
  console.log(`${unknown.status} /zh/gongju/不存在的工具 (unknown-route guard)`);

  assert.equal(canonicals.size, 42, "Each tool must keep a unique canonical URL");
  assert.deepEqual(failures, [], `Chinese tool route regression failures:\n${failures.join("\n")}`);
  console.log(`PASS: ${slugs.length} localized tool pages, SEO/schema parity, route isolation and unknown-slug guard.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
