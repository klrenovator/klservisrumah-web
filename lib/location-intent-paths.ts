import type { Locale } from "@/lib/i18n";

const localePrefix = (locale: Locale) => locale === "en" ? "" : `/${locale}`;

export const LOCATION_INTENT_SLUGS = [
  "aircon-installation",
  "cctv-installation",
  "aircon-servicing",
] as const;

export type LocationIntentSlug = (typeof LOCATION_INTENT_SLUGS)[number];
export type LocationKind = "areas" | "suburbs";

export function locationIntentPath(
  kind: LocationKind,
  placeSlug: string,
  intentSlug: LocationIntentSlug,
  locale: Locale,
): string {
  return `${localePrefix(locale)}/${kind}/${placeSlug}/${intentSlug}`;
}

export function locationIntentLanguageUrls(kind: LocationKind, placeSlug: string, intentSlug: LocationIntentSlug) {
  return {
    en: locationIntentPath(kind, placeSlug, intentSlug, "en"),
    ms: locationIntentPath(kind, placeSlug, intentSlug, "ms"),
    zh: locationIntentPath(kind, placeSlug, intentSlug, "zh"),
  };
}
