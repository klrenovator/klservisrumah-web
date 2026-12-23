import { areaNavList } from "@/config/area-nav.generated";
import {
  AREA_PARENT_BY_SLUG,
  LOCATION_HIERARCHY_ROOTS,
  STANDALONE_SUBURB_PARENT_BY_SLUG,
} from "@/config/location-hierarchy";
import type { Locale } from "@/lib/i18n";

export type LocationParent = { slug: string; name: string };

function localizedAreaName(slug: string, locale: Locale): string | undefined {
  const area = areaNavList.find((item) => item.slug === slug);
  if (!area) return undefined;
  return locale === "en" ? area.name : area.i18n[locale].name;
}

export function getAreaParent(slug: string, locale: Locale): LocationParent | undefined {
  const parentSlug = AREA_PARENT_BY_SLUG[slug];
  if (!parentSlug || parentSlug === slug) return undefined;
  const name = localizedAreaName(parentSlug, locale);
  return name ? { slug: parentSlug, name } : undefined;
}

export function getSuburbParent(slug: string, locale: Locale): LocationParent | undefined {
  const parentSlug = STANDALONE_SUBURB_PARENT_BY_SLUG[slug];
  if (!parentSlug) return undefined;
  const name = localizedAreaName(parentSlug, locale);
  return name ? { slug: parentSlug, name } : undefined;
}

export function getLocationHierarchy(locale: Locale) {
  return LOCATION_HIERARCHY_ROOTS.flatMap((parentSlug) => {
    const parent = areaNavList.find((item) => item.slug === parentSlug);
    if (!parent) return [];
    const children = areaNavList
      .filter((item) => item.slug !== parentSlug && AREA_PARENT_BY_SLUG[item.slug] === parentSlug)
      .map((item) => ({
        slug: item.slug,
        name: locale === "en" ? item.name : item.i18n[locale].name,
      }));
    return [{
      slug: parent.slug,
      name: locale === "en" ? parent.name : parent.i18n[locale].name,
      children,
    }];
  });
}
