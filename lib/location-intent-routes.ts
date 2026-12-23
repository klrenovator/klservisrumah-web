import { buildMetadata } from "@/lib/seo-meta";
import { areaPages } from "@/config/area-data";
import { suburbPages } from "@/config/suburb-data";
import { getLocalizedArea, getLocalizedSuburb } from "@/lib/location-i18n";
import { hasAreaTwin } from "@/lib/bp1-consolidation";
import type { Locale } from "@/lib/i18n";
import { servicesData } from "@/config/services-data";
import { type LocationIntentSlug, type LocationKind, locationIntentLanguageUrls, locationIntentPath } from "@/lib/location-intent-paths";

export { LOCATION_INTENT_SLUGS, locationIntentLanguageUrls, locationIntentPath } from "@/lib/location-intent-paths";
export type { LocationIntentSlug, LocationKind } from "@/lib/location-intent-paths";

export function locationIntentStaticParams(kind: LocationKind) {
  const places = kind === "areas" ? areaPages : suburbPages.filter((place) => !hasAreaTwin(place.slug));
  return places.map((place) => ({ slug: place.slug }));
}

const SERVICE_LABELS: Record<LocationIntentSlug, Record<Locale, string>> = {
  "aircon-installation": {
    en: "Aircon Installation",
    ms: "Pemasangan Aircond",
    zh: "空调安装",
  },
  "cctv-installation": {
    en: "CCTV Installation",
    ms: "Pemasangan CCTV",
    zh: "CCTV安装",
  },
  "aircon-servicing": {
    en: "Aircon Servicing",
    ms: "Servis Aircond",
    zh: "空调保养",
  },
};

function locationName(kind: LocationKind, placeSlug: string, locale: Locale): string | undefined {
  if (kind === "areas") {
    const area = areaPages.find((item) => item.slug === placeSlug);
    return area ? getLocalizedArea(area, locale).name : undefined;
  }
  const suburb = suburbPages.find((item) => item.slug === placeSlug);
  return suburb ? getLocalizedSuburb(suburb, locale).name : undefined;
}

const META_COPY: Record<LocationIntentSlug, Record<Locale, (place: string) => string>> = {
  "aircon-installation": {
    en: (place) => `Plan aircon installation in ${place}. Check published labour rates by unit and HP; confirm equipment supply and materials in writing.`,
    ms: (place) => `Tempah pemasangan aircond di ${place}. Semak kadar buruh mengikut unit dan HP; sahkan bekalan unit serta bahan secara bertulis.`,
    zh: (place) => `预约${place}空调安装。查看按机型与匹数列出的安装费，并书面确认主机供应与材料范围。`,
  },
  "cctv-installation": {
    en: (place) => `Plan CCTV installation in ${place}. Compare listed IP packages, camera views and cable routes; other configurations need a custom quote.`,
    ms: (place) => `Rancang pemasangan CCTV di ${place}. Semak pakej IP, sudut kamera dan laluan kabel; konfigurasi lain memerlukan sebut harga.`,
    zh: (place) => `规划${place}CCTV安装。查看已列IP套餐、摄像头视角与布线路径；其他配置需定制报价。`,
  },
  "aircon-servicing": {
    en: (place) => `Book routine aircon servicing in ${place}. Compare published rates by unit type; chemical cleaning and repairs have separate scopes.`,
    ms: (place) => `Tempah servis aircond berkala di ${place}. Semak kadar mengikut jenis unit; cucian kimia dan pembaikan ialah skop berasingan.`,
    zh: (place) => `预约${place}空调定期保养。查看按机型列出的公开价格；化学清洗与维修另行计价。`,
  },
};

export function locationIntentMetadata({
  kind,
  placeSlug,
  intentSlug,
  locale,
}: {
  kind: LocationKind;
  placeSlug: string;
  intentSlug: LocationIntentSlug;
  locale: Locale;
}) {
  const place = locationName(kind, placeSlug, locale);
  if (!place) return {};
  const serviceLabel = SERVICE_LABELS[intentSlug][locale];
  const title = locale === "zh" ? `${place}${serviceLabel}` : `${serviceLabel} ${locale === "ms" ? "di" : "in"} ${place}`;
  const languageUrls = locationIntentLanguageUrls(kind, placeSlug, intentSlug);
  const service = intentSlug === "cctv-installation" ? servicesData.cctv : servicesData.aircon;
  return buildMetadata({
    title,
    description: META_COPY[intentSlug][locale](place),
    path: locationIntentPath(kind, placeSlug, intentSlug, locale),
    languageUrls,
    image: service.heroImage,
    ogLocale: locale === "ms" ? "ms_MY" : locale === "zh" ? "zh_MY" : "en_MY",
    ogAlternateLocales: locale === "ms" ? ["en_MY", "zh_MY"] : locale === "zh" ? ["en_MY", "ms_MY"] : ["ms_MY", "zh_MY"],
    keywords: [serviceLabel, `${serviceLabel} ${place}`, place],
  });
}

export function locationIntentExists(kind: LocationKind, placeSlug: string): boolean {
  const places = kind === "areas" ? areaPages : suburbPages;
  return places.some((place) => place.slug === placeSlug);
}
