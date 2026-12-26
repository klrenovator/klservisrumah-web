// Type-only import: `MetadataRoute` is a type, and importing it as a value
// makes this module unloadable outside the Next.js bundler (bare Node throws
// "does not provide an export named 'MetadataRoute'"). Keeping it type-only
// lets scripts import the sitemap to verify it — see scripts/generate-ai-context.ts.
import type { MetadataRoute } from "next";
import { servicesData } from "@/config/services-data";
import { areaPages } from "@/config/area-data";
import { blogPosts } from "@/config/blog-data";
import { blogI18n, localizedBlogPath } from "@/config/blog-i18n";
import { suburbPages } from "@/config/suburb-data";
import { hasAreaTwin } from "@/lib/bp1-consolidation";
import { problemLocaleUrls } from "@/config/problem-canonical";
import { indexableProblemPages } from "@/config/problem-index";
import { clusterPages } from "@/config/content-data";
import { POD_FAMILIES, POD_FAMILY_KEYS, podDetailUrls, podHubUrls, type ContentPodFamily } from "@/config/content-locale";
import { toolsList } from "@/config/tools-data";
import { TOOLS_INDEX_PATH, toolLocaleUrls } from "@/config/tools-i18n";
import { slugify, toIsoDate, DEFAULT_CONTENT_DATE } from "@/lib/utils";
import { hasSpecialtyLocaleContent } from "@/config/specialty-locale-content";
import { isEmergencyService } from "@/config/emergency-services";
import { CCTV_PAGE_IDS } from "@/config/cctv-catalog";
import { LOCATION_LOCALE_SERVICE_SLUGS, locationLanguageUrls } from "@/lib/location-localized-routes";
import { LOCATION_INTENT_SLUGS, locationIntentLanguageUrls } from "@/lib/location-intent-routes";
import { AREA_SPECIALTY_ROUTE_MATRIX } from "@/config/area-specialty-route-matrix";
import { areaSpecialtyLanguageUrls } from "@/lib/location-subservice-routes";

const baseUrl = "https://www.klservisrumah.my";

// Stable lastModified date, derived from the manually-maintained content
// release date (lib/utils.ts#DEFAULT_CONTENT_DATE) so the sitemap can never
// drift from the schema dateModified policy or predate newly-published pages
// (it did: /ms/services/* shipped 2026-08-07 with lastmod 2026-07-25).
// Deliberately NOT the build date: a daily-shifting lastmod churns crawl
// budget on pages that did not materially change.
const SITEMAP_LAST_MODIFIED = new Date(`${DEFAULT_CONTENT_DATE}T00:00:00.000Z`);

type Entry = {
  path: string;
  priority: number;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
  /**
   * Real per-language URL cluster (the tools pages). When present, the entry's
   * hreflang points at the actual localised siblings instead of self-referencing.
   */
  languages?: { en: string; ms: string; zh: string };
  /**
   * P2-19: per-URL lastModified override. Blog articles pass their own
   * publication date so the sitemap no longer emits one constant `lastMod`
   * for all 216 posts. All non-blog pages keep the stable release date.
   */
  lastModified?: Date;
};

function entry({ path, priority, changeFrequency = "weekly", languages, lastModified }: Entry): MetadataRoute.Sitemap[number] {
  const cleanPath = path === "/" ? "" : path;
  const pageUrl = `${baseUrl}${cleanPath}`;
  // Self-referencing hreflang. Language switching is client-side, so all three
  // locales are served from this one URL. The previous /ms and /zh alternates
  // 301-redirected back here — and Google discards hreflang clusters whose
  // targets redirect, which silently invalidated the annotations sitewide.
  const langs = languages
    ? {
        "en-MY": `${baseUrl}${languages.en}`,
        "ms-MY": `${baseUrl}${languages.ms}`,
        "zh-MY": `${baseUrl}${languages.zh}`,
        "x-default": `${baseUrl}${languages.en}`
      }
    : {
        "en-MY": pageUrl,
        "ms-MY": pageUrl,
        "zh-MY": pageUrl,
        "x-default": pageUrl
      };
  return {
    url: pageUrl,
    lastModified: lastModified ?? SITEMAP_LAST_MODIFIED,
    changeFrequency,
    priority,
    alternates: {
      languages: langs
    }
  };
}

/**
 * P2-19: per-article sitemap `lastMod` from the post's own publication date
 * (parsed via `toIsoDate` so both "July 20, 2026" and ISO values work).
 */
function blogLastModified(date: string): Date {
  const iso = toIsoDate(date);
  return new Date(`${iso}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Entry[] = [
    { path: "/", priority: 1.0 },
    {
      path: "/services",
      priority: 0.8,
      languages: { en: "/services", ms: "/ms/services", zh: "/zh/services" },
    },
    {
      path: "/pricing",
      priority: 0.82,
      languages: { en: "/pricing", ms: "/ms/harga", zh: "/zh/pricing" },
    },
    {
      path: "/ms/harga",
      priority: 0.8,
      languages: { en: "/pricing", ms: "/ms/harga", zh: "/zh/pricing" },
    },
    {
      path: "/zh/pricing",
      priority: 0.8,
      languages: { en: "/pricing", ms: "/ms/harga", zh: "/zh/pricing" },
    },
    { path: "/areas", priority: 0.8, languages: { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" } },
    { path: "/blog", priority: 0.7 },
    { path: "/faq", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/privacy", priority: 0.35, changeFrequency: "yearly", languages: { en: "/privacy", ms: "/ms/notis-privasi", zh: "/zh/yin-si-sheng-ming" } },
    { path: "/ms/notis-privasi", priority: 0.3, changeFrequency: "yearly", languages: { en: "/privacy", ms: "/ms/notis-privasi", zh: "/zh/yin-si-sheng-ming" } },
    { path: "/zh/yin-si-sheng-ming", priority: 0.3, changeFrequency: "yearly", languages: { en: "/privacy", ms: "/ms/notis-privasi", zh: "/zh/yin-si-sheng-ming" } },
    { path: "/terms", priority: 0.35, changeFrequency: "yearly", languages: { en: "/terms", ms: "/ms/terma", zh: "/zh/tiao-kuan" } },
    { path: "/ms/terma", priority: 0.3, changeFrequency: "yearly", languages: { en: "/terms", ms: "/ms/terma", zh: "/zh/tiao-kuan" } },
    { path: "/zh/tiao-kuan", priority: 0.3, changeFrequency: "yearly", languages: { en: "/terms", ms: "/ms/terma", zh: "/zh/tiao-kuan" } },
    { path: "/projects", priority: 0.7 },
    { path: "/problems", priority: 0.75, languages: { en: "/problems", ms: "/ms/problems", zh: "/zh/problems" } },
    { path: "/near-me", priority: 0.78 },
    // The ten content-pod hubs are now emitted (with their localized twins) in
    // the `contentPodRoutes` block below — audit P3-12.
    // The free-tools cluster exists in three languages at three real URLs —
    // every member entry carries the full hreflang cluster so the annotations
    // resolve both ways (Google drops clusters that only link one way).
    {
      path: TOOLS_INDEX_PATH.en,
      priority: 0.8,
      languages: { en: TOOLS_INDEX_PATH.en, ms: TOOLS_INDEX_PATH.ms, zh: TOOLS_INDEX_PATH.zh }
    },
    { path: TOOLS_INDEX_PATH.ms, priority: 0.8, languages: { en: TOOLS_INDEX_PATH.en, ms: TOOLS_INDEX_PATH.ms, zh: TOOLS_INDEX_PATH.zh } },
    { path: TOOLS_INDEX_PATH.zh, priority: 0.8, languages: { en: TOOLS_INDEX_PATH.en, ms: TOOLS_INDEX_PATH.ms, zh: TOOLS_INDEX_PATH.zh } },
    // Derived from the tool registry so a new estimator is never missed.
    ...toolsList.flatMap((tool) => {
      const urls = toolLocaleUrls(tool.slug);
      return [
        { path: urls.en, priority: 0.82, languages: urls },
        { path: urls.ms, priority: 0.82, languages: urls },
        { path: urls.zh, priority: 0.82, languages: urls }
      ];
    }),
    // CF-4: `/estimate` + `/estimate/<slug>` are the owner's WhatsApp share
    // links — live and crawlable but NOINDEX (they are index-thin duplicates
    // of the tools, and the canonical money pages are `/services/<slug>/cost`).
    // A sitemap must never advertise a URL that answers with `noindex`.
  ];

  // The main service page is the head of a REAL three-URL hreflang cluster
  // (`/services/<slug>` + `/ms/services/<slug>` + `/zh/services/<slug>`, the
  // H3 pilot) — every member carries the full cluster so the annotations
  // resolve both ways. The /cost money pages join the same pattern (P3-12
  // phase 3: real MS/ZH cost guides); only /emergency and the non-tranche
  // sub-service pages stay English-only with self-referencing hreflang.
  const serviceRoutes: Entry[] = Object.values(servicesData).flatMap((service) => {
    const costLanguages = {
      en: `/services/${service.slug}/cost`,
      ms: `/ms/services/${service.slug}/cost`,
      zh: `/zh/services/${service.slug}/cost`,
    };
    return [
    {
      path: `/services/${service.slug}`,
      priority: 0.95,
      languages: {
        en: `/services/${service.slug}`,
        ms: `/ms/services/${service.slug}`,
        zh: `/zh/services/${service.slug}`,
      },
    },
    { path: `/ms/services/${service.slug}`, priority: 0.9, languages: { en: `/services/${service.slug}`, ms: `/ms/services/${service.slug}`, zh: `/zh/services/${service.slug}` } },
    { path: `/zh/services/${service.slug}`, priority: 0.9, languages: { en: `/services/${service.slug}`, ms: `/ms/services/${service.slug}`, zh: `/zh/services/${service.slug}` } },
    { path: `/near-me/${service.slug}`, priority: 0.86 },
    { path: `/services/${service.slug}/cost`, priority: 0.88, languages: costLanguages },
    { path: `/ms/services/${service.slug}/cost`, priority: 0.85, languages: costLanguages },
    { path: `/zh/services/${service.slug}/cost`, priority: 0.85, languages: costLanguages },
    // P2-03: only the 12 services with real emergency semantics ship an
    // emergency page — the retired 17 are 301'd (middleware) and must not be
    // advertised in the sitemap.
    ...(isEmergencyService(service.slug)
      ? [{ path: `/services/${service.slug}/emergency`, priority: 0.86 }]
      : []),
    ...service.subServices.map((sub) => {
      const subSlug = slugify(sub.name);
      // Priority tranche specialties have real MS/ZH twins — emit the full
      // three-URL hreflang cluster for EN + the two localized members.
      const hasLocale = (service.slug === "cctv" && CCTV_PAGE_IDS.includes(subSlug)) || hasSpecialtyLocaleContent(service.slug, subSlug, "ms");
      const languages = hasLocale
        ? {
            en: `/services/${service.slug}/${subSlug}`,
            ms: `/ms/services/${service.slug}/${subSlug}`,
            zh: `/zh/services/${service.slug}/${subSlug}`,
          }
        : undefined;
      return { path: `/services/${service.slug}/${subSlug}`, priority: 0.9, languages };
    }),
    // Localized members of the priority specialty hreflang clusters.
    ...service.subServices.flatMap((sub) => {
      const subSlug = slugify(sub.name);
      if (!((service.slug === "cctv" && CCTV_PAGE_IDS.includes(subSlug)) || hasSpecialtyLocaleContent(service.slug, subSlug, "ms"))) return [];
      const languages = {
        en: `/services/${service.slug}/${subSlug}`,
        ms: `/ms/services/${service.slug}/${subSlug}`,
        zh: `/zh/services/${service.slug}/${subSlug}`,
      };
      return [
        { path: `/ms/services/${service.slug}/${subSlug}`, priority: 0.86, languages },
        { path: `/zh/services/${service.slug}/${subSlug}`, priority: 0.86, languages },
      ];
    }),
    ];
  });

  const clusterRoutes: Entry[] = clusterPages.flatMap((page) => {
    const languages = page.i18n?.ms && page.i18n?.zh
      ? {
          en: `/services/${page.relatedServiceSlug}/${page.slug}`,
          ms: `/ms/services/${page.relatedServiceSlug}/${page.slug}`,
          zh: `/zh/services/${page.relatedServiceSlug}/${page.slug}`,
        }
      : undefined;
    return [
      { path: `/services/${page.relatedServiceSlug}/${page.slug}`, priority: 0.82, languages },
      ...(languages ? [
        { path: languages.ms, priority: 0.78, languages },
        { path: languages.zh, priority: 0.78, languages },
      ] : []),
    ];
  });
  // BP-1 phase 1: `/areas/<area>/<svc>/near-me` is gone. Those 1,073 URLs were
  // literal duplicates of their own parent (only the word "near" differed) and
  // are now 301-redirected to `/areas/<area>/<svc>` — see
  // `lib/bp1-consolidation.ts`. Listing them here would ask Google to crawl a
  // thousand pages that answer with a redirect.
  const localeAreaDirectoryRoutes: Entry[] = [
    { path: "/ms/areas", priority: 0.76, languages: { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" } },
    { path: "/zh/areas", priority: 0.76, languages: { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" } },
  ];
  const areaRoutes: Entry[] = areaPages.flatMap((area) => {
    const hubLanguages = locationLanguageUrls("areas", area.slug);
    const serviceEntries = Object.keys(servicesData).flatMap((serviceSlug) => {
      const base = `/areas/${area.slug}/${serviceSlug}`;
      if (!LOCATION_LOCALE_SERVICE_SLUGS.includes(serviceSlug as (typeof LOCATION_LOCALE_SERVICE_SLUGS)[number])) {
        return [{ path: base, priority: 0.9 }];
      }
      const languages = locationLanguageUrls("areas", area.slug, serviceSlug);
      return [
        { path: languages.en, priority: 0.9, languages },
        { path: languages.ms, priority: 0.86, languages },
        { path: languages.zh, priority: 0.86, languages },
      ];
    });
    return [
      { path: `/areas/${area.slug}`, priority: 0.85, languages: hubLanguages },
      { path: hubLanguages.ms, priority: 0.8, languages: hubLanguages },
      { path: hubLanguages.zh, priority: 0.8, languages: hubLanguages },
      ...serviceEntries,
    ];
  });
  const areaSpecialtyRoutes: Entry[] = areaPages.flatMap((area) =>
    Object.entries(AREA_SPECIALTY_ROUTE_MATRIX).flatMap(([serviceSlug, subserviceSlugs]) =>
      subserviceSlugs.flatMap((subserviceSlug) => {
        const languages = areaSpecialtyLanguageUrls(area.slug, serviceSlug, subserviceSlug);
        return [
          { path: languages.en, priority: 0.78, languages },
          { path: languages.ms, priority: 0.74, languages },
          { path: languages.zh, priority: 0.74, languages },
        ];
      })
    )
  );
  // Only list suburbs that do NOT have an `/areas` twin. The 37 overlapping
  // suburbs 301 to `/areas/<slug>/<service>` (BP-1 phase 1 — they are no longer
  // generated at all), and a sitemap should never advertise a URL that answers
  // with a redirect. `hasAreaTwin` is the same predicate the route's
  // `generateStaticParams` and the middleware redirect use, so the three can
  // never disagree.
  const suburbRoutes: Entry[] = suburbPages
    .filter((suburb) => !hasAreaTwin(suburb.slug))
    .flatMap((suburb) => Object.keys(servicesData).flatMap((serviceSlug) => {
      const base = `/suburbs/${suburb.slug}/${serviceSlug}`;
      if (!LOCATION_LOCALE_SERVICE_SLUGS.includes(serviceSlug as (typeof LOCATION_LOCALE_SERVICE_SLUGS)[number])) {
        return [{ path: base, priority: 0.85 }];
      }
      const languages = locationLanguageUrls("suburbs", suburb.slug, serviceSlug);
      return [
        { path: languages.en, priority: 0.85, languages },
        { path: languages.ms, priority: 0.81, languages },
        { path: languages.zh, priority: 0.81, languages },
      ];
    }));
  const locationIntentAreaRoutes: Entry[] = areaPages.flatMap((area) => LOCATION_INTENT_SLUGS.flatMap((intentSlug) => {
    const languages = locationIntentLanguageUrls("areas", area.slug, intentSlug);
    return [
      { path: languages.en, priority: 0.89, languages },
      { path: languages.ms, priority: 0.85, languages },
      { path: languages.zh, priority: 0.85, languages },
    ];
  }));
  const locationIntentSuburbRoutes: Entry[] = suburbPages
    .filter((suburb) => !hasAreaTwin(suburb.slug))
    .flatMap((suburb) => LOCATION_INTENT_SLUGS.flatMap((intentSlug) => {
      const languages = locationIntentLanguageUrls("suburbs", suburb.slug, intentSlug);
      return [
        { path: languages.en, priority: 0.85, languages },
        { path: languages.ms, priority: 0.81, languages },
        { path: languages.zh, priority: 0.81, languages },
      ];
    }));
  const problemRoutes: Entry[] = indexableProblemPages().flatMap((problem) => {
    const languages = problemLocaleUrls(problem.slug);
    return [
      { path: languages.en, priority: 0.8, languages },
      { path: languages.ms, priority: 0.76, languages },
      { path: languages.zh, priority: 0.76, languages },
    ];
  });
  // P2-19: each article carries its own lastMod (publication date) so the
  // sitemap stops emitting one constant date for all 216 posts.
  const blogRoutes: Entry[] = blogPosts.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.7, changeFrequency: "monthly", lastModified: blogLastModified(post.date) }));

  // Locale blog and FAQ routes — only include posts that have full translations
  const localeBlogRoutes: Entry[] = [];
  for (const post of blogPosts) {
    const i18n = blogI18n[post.slug];
    if (i18n?.ms) localeBlogRoutes.push({ path: localizedBlogPath("ms", i18n.ms.slug), priority: 0.65, changeFrequency: "monthly", lastModified: blogLastModified(post.date) });
    if (i18n?.zh) localeBlogRoutes.push({ path: localizedBlogPath("zh", i18n.zh.slug), priority: 0.65, changeFrequency: "monthly", lastModified: blogLastModified(post.date) });
  }
  const localeFaqRoutes: Entry[] = [
    { path: "/ms/soalan-lazim", priority: 0.7 },
    { path: "/zh/chang-jian-wen-ti", priority: 0.7 },
    { path: "/ms/blog", priority: 0.65 },
    { path: "/zh/bo-ke", priority: 0.65 },
    // H3 pilot: the localized services directories are the hubs of the new
    // real MS/ZH service tree (the per-service pages are emitted above with
    // their full hreflang clusters).
    { path: "/ms/services", priority: 0.78, languages: { en: "/services", ms: "/ms/services", zh: "/zh/services" } },
    { path: "/zh/services", priority: 0.78, languages: { en: "/services", ms: "/ms/services", zh: "/zh/services" } },
    // Localized problem hubs. Every MS/ZH problem page breadcrumbs up to these,
    // and before they existed those crumbs pointed at a 404 (/ms/problems) and
    // a soft-404 (/zh/problems, served by the Chinese catch-all).
    { path: "/ms/problems", priority: 0.7, languages: { en: "/problems", ms: "/ms/problems", zh: "/zh/problems" } },
    { path: "/zh/problems", priority: 0.7, languages: { en: "/problems", ms: "/ms/problems", zh: "/zh/problems" } },
  ];

  // Audit P3-12 — content-pod hubs and detail pages now exist as real
  // three-URL hreflang clusters (`/…`, `/ms/…`, `/zh/…`). The English page is
  // the cluster head; its MS/ZH twins are crawlable, indexable routes, so
  // every member carries the full cluster (Google drops one-way annotations).
  const POD_DETAIL_PRIORITY: Record<ContentPodFamily, number> = {
    answers: 0.8, brands: 0.66, commercial: 0.72, compare: 0.7, guides: 0.7,
    guidesMaintenance: 0.68, process: 0.74, residential: 0.72, seasonal: 0.65, top: 0.64,
  };
  const POD_HUB_PRIORITY: Record<ContentPodFamily, number> = {
    answers: 0.76, brands: 0.66, commercial: 0.72, compare: 0.72, guides: 0.74,
    guidesMaintenance: 0.7, process: 0.72, residential: 0.72, seasonal: 0.68, top: 0.66,
  };
  const contentPodRoutes: Entry[] = POD_FAMILY_KEYS.flatMap((family) => {
    const detailPriority = POD_DETAIL_PRIORITY[family];
    const hubPriority = POD_HUB_PRIORITY[family];
    const hub = podHubUrls(family);
    const entries: Entry[] = [
      { path: hub.en, priority: hubPriority, languages: hub },
      { path: hub.ms, priority: hubPriority - 0.04, languages: hub },
      { path: hub.zh, priority: hubPriority - 0.04, languages: hub },
    ];
    for (const page of POD_FAMILIES[family].pages) {
      const urls = podDetailUrls(family, page.slug);
      entries.push(
        { path: urls.en, priority: detailPriority, languages: urls },
        { path: urls.ms, priority: detailPriority - 0.04, languages: urls },
        { path: urls.zh, priority: detailPriority - 0.04, languages: urls },
      );
    }
    return entries;
  });

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...clusterRoutes,
    ...localeAreaDirectoryRoutes,
    ...areaRoutes,
    ...areaSpecialtyRoutes,
    ...suburbRoutes,
    ...locationIntentAreaRoutes,
    ...locationIntentSuburbRoutes,
    ...problemRoutes,
    ...blogRoutes,
    ...localeBlogRoutes,
    ...localeFaqRoutes,
    ...contentPodRoutes
  ].map(entry);
}
