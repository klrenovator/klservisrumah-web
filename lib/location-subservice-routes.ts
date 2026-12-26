import type { Locale } from "@/lib/i18n";
import { AREA_SPECIALTY_ROUTE_MATRIX, type AreaSpecialtyServiceSlug } from "@/config/area-specialty-route-matrix";

export function areaSpecialtySubserviceSlugs(serviceSlug: string): readonly string[] {
  return Object.prototype.hasOwnProperty.call(AREA_SPECIALTY_ROUTE_MATRIX, serviceSlug)
    ? AREA_SPECIALTY_ROUTE_MATRIX[serviceSlug as AreaSpecialtyServiceSlug]
    : [];
}

export function areaSpecialtyPath(
  areaSlug: string,
  serviceSlug: string,
  subserviceSlug: string,
  locale: Locale,
): string {
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${prefix}/areas/${areaSlug}/${serviceSlug}/${subserviceSlug}`;
}

export function areaSpecialtyLanguageUrls(
  areaSlug: string,
  serviceSlug: string,
  subserviceSlug: string,
) {
  return {
    en: areaSpecialtyPath(areaSlug, serviceSlug, subserviceSlug, "en"),
    ms: areaSpecialtyPath(areaSlug, serviceSlug, subserviceSlug, "ms"),
    zh: areaSpecialtyPath(areaSlug, serviceSlug, subserviceSlug, "zh"),
  };
}
