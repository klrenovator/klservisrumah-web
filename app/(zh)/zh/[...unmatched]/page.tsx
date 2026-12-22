import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canonicalToolSlug } from "@/config/tools-i18n";

/**
 * Percent-encoded CJK path segments miss Next's literal Unicode static-route
 * matcher and arrive here as [...unmatched]. Reuse each existing page module
 * rather than rebuilding its content, metadata, or schema in a fallback.
 *
 * Keep this explicit literal-import registry: it lets the bundler keep each
 * wizard/page chunk separate, and its keys are the existing localized ZH
 * slugs from TOOL_SLUG_I18N (no new paths or aliases).
 */
const ZH_TOOL_PAGE_LOADERS = {
  "变频空调省电计算器": () => import("../gongju/变频空调省电计算器/page"),
  "玻璃更换费用": () => import("../gongju/玻璃更换费用/page"),
  "插座数量计算器": () => import("../gongju/插座数量计算器/page"),
  "厨房装修估价": () => import("../gongju/厨房装修估价/page"),
  "窗户更换估价": () => import("../gongju/窗户更换估价/page"),
  "窗帘安装估价": () => import("../gongju/窗帘安装估价/page"),
  "瓷砖数量计算器": () => import("../gongju/瓷砖数量计算器/page"),
  "地板面积计算器": () => import("../gongju/地板面积计算器/page"),
  "灯具安装计算器": () => import("../gongju/灯具安装计算器/page"),
  "电工安装费用": () => import("../gongju/电工安装费用/page"),
  "电视安装估价": () => import("../gongju/电视安装估价/page"),
  "吊扇安装估价": () => import("../gongju/吊扇安装估价/page"),
  "防水费用计算器": () => import("../gongju/防水费用计算器/page"),
  "房间装修估价": () => import("../gongju/房间装修估价/page"),
  "家具组装估价": () => import("../gongju/家具组装估价/page"),
  "空调安装费用计算器": () => import("../gongju/空调安装费用计算器/page"),
  "空调电费计算器": () => import("../gongju/空调电费计算器/page"),
  "空调服务诊断": () => import("../gongju/空调服务诊断/page"),
  "空调加雪种费用计算器": () => import("../gongju/空调加雪种费用计算器/page"),
  "空调匹数计算器": () => import("../gongju/空调匹数计算器/page"),
  "空调BTU计算器": () => import("../gongju/空调BTU计算器/page"),
  "漏水诊断": () => import("../gongju/漏水诊断/page"),
  "门安装费用": () => import("../gongju/门安装费用/page"),
  "墙面面积计算器": () => import("../gongju/墙面面积计算器/page"),
  "水管更换费用": () => import("../gongju/水管更换费用/page"),
  "水管漏水估价": () => import("../gongju/水管漏水估价/page"),
  "水管诊断": () => import("../gongju/水管诊断/page"),
  "水压问题排查": () => import("../gongju/水压问题排查/page"),
  "塑胶地板费用": () => import("../gongju/塑胶地板费用/page"),
  "天花板计算器": () => import("../gongju/天花板计算器/page"),
  "天花更换费用": () => import("../gongju/天花更换费用/page"),
  "天花面积计算器": () => import("../gongju/天花面积计算器/page"),
  "屋顶更换费用": () => import("../gongju/屋顶更换费用/page"),
  "屋顶面积计算器": () => import("../gongju/屋顶面积计算器/page"),
  "屋顶维修估价": () => import("../gongju/屋顶维修估价/page"),
  "阳台防水估价": () => import("../gongju/阳台防水估价/page"),
  "油漆计算器": () => import("../gongju/油漆计算器/page"),
  "油漆用量计算器": () => import("../gongju/油漆用量计算器/page"),
  "浴室防水估价": () => import("../gongju/浴室防水估价/page"),
  "浴室装修估价": () => import("../gongju/浴室装修估价/page"),
  "杂工费用估价": () => import("../gongju/杂工费用估价/page"),
  "装修预算计算器": () => import("../gongju/装修预算计算器/page"),
} satisfies Record<string, () => Promise<{ default: React.ComponentType; metadata: Metadata }>>;

const NOT_FOUND_METADATA: Metadata = {
  robots: { index: false, follow: false },
};

async function loadLocalizedToolPage(unmatched: string[]) {
  if (unmatched.length !== 2 || unmatched[0] !== "gongju") return null;

  let slug: string;
  try {
    // Next may pass the segment encoded or already decoded, depending on the
    // request path; decodeURIComponent safely handles both forms.
    slug = decodeURIComponent(unmatched[1]);
  } catch {
    return null;
  }

  // Guard the catch-all to the exact 42 localized tool slugs. This prevents
  // arbitrary /zh/gongju/* paths from becoming successful route matches.
  if (!canonicalToolSlug("zh", slug)) return null;
  const loader = ZH_TOOL_PAGE_LOADERS[slug as keyof typeof ZH_TOOL_PAGE_LOADERS];
  if (!loader) return null;
  return loader();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unmatched: string[] }>;
}): Promise<Metadata> {
  const { unmatched } = await params;
  const page = await loadLocalizedToolPage(unmatched);
  // Return the original concrete page's metadata verbatim, preserving its
  // canonical, hreflang, Open Graph and description values byte-for-byte.
  return page?.metadata ?? NOT_FOUND_METADATA;
}

export default async function ZhUnmatchedCatchAll({
  params,
}: {
  params: Promise<{ unmatched: string[] }>;
}) {
  const { unmatched } = await params;
  const page = await loadLocalizedToolPage(unmatched);
  if (!page) notFound();

  // Render the original page component in-place. This preserves its Chinese
  // content, wizard, JSON-LD graph and breadcrumbs without redirecting.
  const OriginalPage = page.default;
  return <OriginalPage />;
}
