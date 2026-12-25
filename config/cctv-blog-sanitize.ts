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

type CctvMetaCopy = { metaTitle: string; metaDesc: string };
const CCTV_METADATA: Record<string, Record<"en" | "ms" | "zh", CctvMetaCopy>> = {
  "cctv-installation-kl": {
    en: {
      metaTitle: "CCTV Installation: Cameras, Cabling & Setup | KL",
      metaDesc: "Plan CCTV camera placement, cabling, recording and app setup in KL & Selangor. Final scope and price are confirmed in a written quotation."
    },
    ms: {
      metaTitle: "Pemasangan CCTV: Kamera, Kabel & Tetapan KL",
      metaDesc: "Rancang penempatan kamera, kabel, rakaman dan aplikasi CCTV di KL & Selangor. Skop serta harga akhir disahkan melalui sebut harga bertulis."
    },
    zh: {
      metaTitle: "吉隆坡与雪兰莪监控安装：摄像头、布线与设置",
      metaDesc: "规划吉隆坡与雪兰莪的监控摄像头位置、布线、录像和应用程序设置。最终施工范围与价格以书面报价确认为准。"
    }
  },
  "condo-wifi-cctv-package-kl": {
    en: {
      metaTitle: "Condo Wi-Fi CCTV: Four-Camera Planning Guide",
      metaDesc: "Review a four-camera Wi-Fi CCTV layout for managed condos, including camera placement, power, Wi-Fi coverage and recording options. Confirm equipment and scope by quote."
    },
    ms: {
      metaTitle: "Pakej CCTV Wi-Fi Kondominium: Panduan 4 Kamera",
      metaDesc: "Semak susun atur CCTV Wi-Fi empat kamera, bekalan kuasa, liputan Wi-Fi dan pilihan rakaman untuk kondominium. Model serta skop disahkan melalui sebut harga."
    },
    zh: {
      metaTitle: "公寓 Wi-Fi 监控：四摄像头方案指南",
      metaDesc: "了解公寓四摄像头 Wi-Fi 监控的布点、电源、无线覆盖与录像选项。设备型号和施工范围须以报价确认。"
    }
  },
  "landed-house-poe-cctv-kl": {
    en: {
      metaTitle: "Landed-Home PoE CCTV: Eight-Camera Planning Guide",
      metaDesc: "Plan an eight-camera wired PoE CCTV layout for a landed home, including cable routes, NVR capacity and storage. Confirm system specification and final scope by quote."
    },
    ms: {
      metaTitle: "CCTV PoE Rumah Landed: Panduan 8 Kamera KL",
      metaDesc: "Rancang susun atur CCTV PoE lapan kamera untuk rumah landed, termasuk laluan kabel, kapasiti NVR dan storan. Spesifikasi serta skop akhir disahkan dalam sebut harga."
    },
    zh: {
      metaTitle: "有地住宅 PoE 监控：八摄像头规划指南",
      metaDesc: "规划有地住宅八摄像头 PoE 监控的布线、NVR 容量与存储方案。设备规格和最终范围须按现场以书面报价确认为准。"
    }
  }
};

export function getCctvBlogMetaCopy(slug: string, locale: "en" | "ms" | "zh") {
  return CCTV_METADATA[slug]?.[locale];
}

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
  const metadata = getCctvBlogMetaCopy(post.slug, "en");
  if (metadata) {
    next.metaTitle = metadata.metaTitle;
    next.metaDesc = metadata.metaDesc;
  }
  return next;
}
