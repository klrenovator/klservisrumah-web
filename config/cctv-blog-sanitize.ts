import type { BlogPost } from "@/config/blog-data";

export const CCTV_LEGACY_BLOG_SLUGS = new Set([
  "cctv-health-check-and-relocation-kl",
  "cctv-installation-kl",
  "condo-wifi-cctv-package-kl",
  "landed-house-poe-cctv-kl",
  "cctv-not-recording-storage-full",
  "cctv-not-recording",
  "single-camera-add-on-kl",
]);

const LEGACY_DETAIL_TARGETS: Record<string, string> = {
  "condo-wi-fi-cctv-package-4-cameras": "wireless-cctv",
  "landed-house-poe-cctv-8-cameras": "ip-cctv",
  "single-camera-add-on": "ip-cctv",
  "cctv-system-health-check-and-relocation": "cctv-maintenance",
};

/**
 * Replace stale, unapproved CCTV claims in the migrated editorial records while
 * retaining the useful article URLs and diagnostic context. Current prices and
 * scope are linked to the live catalog rather than copied into old articles.
 */
export function sanitizeCctvBlogText(value: string, locale: "en" | "ms" | "zh"): string {
  const quote = locale === "ms" ? "sebut harga selepas skop disahkan" : locale === "zh" ? "确认范围后提供报价" : "custom quotation after the scope is confirmed";
  const warranty = locale === "ms"
    ? "Sebarang jaminan perkakasan mengikut terma pengilang; perlindungan kerja dan tempohnya mesti dinyatakan dalam sebut harga bertulis."
    : locale === "zh"
      ? "硬件保修按制造商条款；施工保修范围与期限须写入正式报价。"
      : "Hardware warranty follows the manufacturer's terms; any workmanship coverage and duration must be stated in the written quotation.";
  const product = locale === "ms"
    ? "Model, spesifikasi dan keserasian peralatan sebenar disahkan dalam sebut harga."
    : locale === "zh"
      ? "具体设备型号、规格与兼容性以正式报价核验为准。"
      : "Exact equipment models, specifications and compatibility are confirmed in the quotation.";
  const visit = locale === "ms"
    ? "Keperluan lawatan tapak, skop dan sebarang caj disahkan lebih awal."
    : locale === "zh"
      ? "现场勘查需求、范围及相关费用会提前确认。"
      : "Any site visit, its scope and applicable charge are confirmed in advance.";

  let text = value;
  // Retired CCTV prices in migrated articles are deliberately not carried over;
  // the current approved package/rate table is the only customer price source.
  text = text.replace(/RM\s*\d[\d,]*(?:\.\d+)?(?:\s*(?:–|—|-|to|hingga|至)\s*RM?\s*\d[\d,]*(?:\.\d+)?)?/gi, quote);
  text = text.replace(/(?:12\s*[- ]?month(?:s)?|12\s*bulan|12\s*个月)[^\n.!?。！？]*(?:warranty|jaminan|保修)[^\n.!?。！？]*[.!?。！？]?/gi, warranty);
  text = text.replace(/(?:free\s+site\s+survey|tinjauan\s+tapak\s+percuma|免费现场勘察|免现场勘察)[^\n.!?。！？]*[.!?。！？]?/gi, visit);
  text = text.replace(/(?:fixed\s+quote\s+in\s+24\s+hours|quote\s+within\s+24\s+hours|sebut\s+harga\s+tetap\s+dalam\s+24\s+jam|24\s*小时内(?:提供|回复)(?:固定)?报价)[^\n.!?。！？]*[.!?。！？]?/gi, quote);
  text = text.replace(/\b(?:4\s*MP|4MP|2\s*TB|2TB|1[- ]week|one week|7[–-]14 days|7 hingga 14 hari|7–14 天|一周连续录像)\b[^\n.!?。！？]*[.!?。！？]?/gi, product);
  text = text.replace(/(?:cloud recording|cloud storage|rakaman awan|penyimpanan awan|云端录像|云存储)/gi, locale === "ms" ? "fungsi storan awan mengikut model dan pelan langganan" : locale === "zh" ? "云存储功能视型号与订阅计划而定" : "cloud storage subject to the selected model and subscription plan");
  text = text.replace(/(?:12[- ]month camera & installation warranty|12[- ]month camera and installation warranty|jaminan kamera dan pemasangan 12 bulan|jaminan kamera & pemasangan 12 bulan|12 个月摄像头与安装保修|12个月摄像头与安装保修)/gi, warranty);
  text = text.replace(/\/(?:((?:ms|zh)\/)?)services\/(?:cctv\/)?cctv-system-health-check-and-relocation/gi, "/$1services/cctv/cctv-maintenance");
  text = text.replace(/\/(?:((?:ms|zh)\/)?)services\/cctv\/(?:condo-wi-fi-cctv-package-4-cameras|landed-house-poe-cctv-8-cameras|single-camera-add-on)/gi, (path, localePrefix: string) => {
    const oldSlug = path.split("/").pop() ?? "";
    return `/${localePrefix ?? ""}services/cctv/${LEGACY_DETAIL_TARGETS[oldSlug] ?? "ip-cctv"}`;
  });
  for (const [legacySlug, canonicalSlug] of Object.entries(LEGACY_DETAIL_TARGETS)) {
    text = text.replaceAll(legacySlug, canonicalSlug);
  }
  text = text.replace(/\/estimate\/cctv/gi, "/services/cctv/cctv-quotation-estimator");

  // Replace any remaining sentence/line that asserts a warranty duration or an
  // unverified workmanship promise; keep its place in the editorial flow.
  text = text.split("\n").map((line) => /warrant|jaminan|保修/i.test(line) ? warranty : line).join("\n");
  return text.replace(/\n{3,}/g, "\n\n");
}

export function sanitizeCctvEnglishPost<T extends BlogPost>(post: T): T {
  if (!CCTV_LEGACY_BLOG_SLUGS.has(post.slug)) return post;
  const next = { ...post };
  for (const key of ["title", "excerpt", "metaTitle", "metaDesc", "content"] as const) {
    next[key] = sanitizeCctvBlogText(post[key], "en") as T[typeof key];
  }
  return next;
}
