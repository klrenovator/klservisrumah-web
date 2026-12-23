"use client";

import React from "react";
import { type SupportedLang, useLang } from "@/context/lang-context";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "@/hooks/use-translations";

const LANG_OPTIONS: { code: SupportedLang; short: string; full: string }[] = [
  { code: "en", short: "EN", full: "English" },
  { code: "ms", short: "BM", full: "Bahasa Malaysia" },
  { code: "zh", short: "中", full: "中文" }
];

/**
 * Trilingual language switcher — klrenovator.com-style segmented pill
 * (EN | BM | 中) with the active locale highlighted.
 *
 * Most of the site keeps client-side language switching at the same URL.
 * Routes with fully translated, indexable siblings (including service hubs and
 * the approved Aircon/CCTV location pages) navigate to their real locale URL.
 */
export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  // These hubs have real translated server-rendered pages. Keeping the user
  // on /blog or /faq only changed the small client widgets, while the large
  // article/FAQ directory stayed English. Navigate to the matching localized
  // hub so the complete page (including its data) changes language.
  const localizedHub = (nextLang: SupportedLang): string | null => {
    const base = pathname.replace(/^\/(ms|zh)(?=\/|$)/, "") || "/";
    const hubs: Record<string, Record<SupportedLang, string>> = {
      "/blog": { en: "/blog", ms: "/ms/blog", zh: "/zh/bo-ke" },
      "/faq": { en: "/faq", ms: "/ms/soalan-lazim", zh: "/zh/chang-jian-wen-ti" },
      "/services": { en: "/services", ms: "/ms/services", zh: "/zh/services" },
    };
    // Location directories, area hubs and all approved Aircon/CCTV location
    // intent pages have real server-rendered locale siblings. Other location-
    // service paths remain client-switched until translated routes exist.
    if (base === "/areas") {
      return { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" }[nextLang];
    }
    const areaHubMatch = base.match(/^\/areas\/([a-z0-9-]+)$/);
    if (areaHubMatch) {
      const slug = areaHubMatch[1];
      return { en: `/areas/${slug}`, ms: `/ms/areas/${slug}`, zh: `/zh/areas/${slug}` }[nextLang];
    }
    const locationServiceMatch = base.match(/^\/(areas|suburbs)\/([a-z0-9-]+)\/(aircon|cctv|aircon-installation|cctv-installation|aircon-servicing)$/);
    if (locationServiceMatch) {
      const [, kind, place, service] = locationServiceMatch;
      return { en: `/${kind}/${place}/${service}`, ms: `/ms/${kind}/${place}/${service}`, zh: `/zh/${kind}/${place}/${service}` }[nextLang];
    }
    // Service detail pages (the H3 pilot) also have real localized twins.
    // Sub-service / cost / emergency paths have none yet, so they keep the
    // client-side switch at the same URL (no hub match → null).
    const serviceMatch = base.match(/^\/services\/([a-z0-9-]+)$/);
    if (serviceMatch) {
      const slug = serviceMatch[1];
      return { en: `/services/${slug}`, ms: `/ms/services/${slug}`, zh: `/zh/services/${slug}` }[nextLang];
    }
    return hubs[base]?.[nextLang] ?? null;
  };

  const handleChange = (nextLang: SupportedLang) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    const destination = localizedHub(nextLang);
    if (destination && destination !== pathname) router.push(destination);
  };

  return (
    <div
      role="group"
      aria-label={t("languageSwitcher.label")}
      className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 shadow-xs"
    >
      {LANG_OPTIONS.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => handleChange(option.code)}
            aria-pressed={active}
            // The button name is just the language name ("English", "Bahasa
            // Malaysia", "中文") — locale-neutral by construction. The wrapping
            // group's translated aria-label already supplies the "language"
            // context, so no hardcoded English suffix is needed here.
            aria-label={option.full}
            title={option.full}
            className={`min-h-9 min-w-8 rounded-full px-1.5 py-1.5 text-[11px] min-[430px]:min-w-9 min-[430px]:px-3 min-[430px]:text-xs font-bold leading-5 transition-colors ${
              active
                ? "bg-[#075985] text-white shadow-sm"
                : "text-[#475569] hover:bg-slate-50 hover:text-[#075985]"
            }`}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}

// Re-export helper for advanced callers
export { stripLocale, withLocale } from "@/lib/i18n";
