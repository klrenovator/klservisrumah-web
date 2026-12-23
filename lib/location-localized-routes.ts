import { buildMetadata } from "@/lib/seo-meta";
import type { Locale } from "@/lib/i18n";
import type { ServiceDetail } from "@/config/services-data";
import { getLocalizedService } from "@/lib/service-i18n";

export const LOCATION_LOCALE_SERVICE_SLUGS = ["aircon", "cctv"] as const;
export const LOCATION_INTENT_SLUGS = ["aircon-installation", "cctv-installation", "aircon-servicing"] as const;
export const ALL_LOCATION_PAGE_SLUGS = [...LOCATION_LOCALE_SERVICE_SLUGS, ...LOCATION_INTENT_SLUGS] as const;

export function localePrefix(locale: Locale): string {
  return locale === "en" ? "" : `/${locale}`;
}

export function locationHubPath(slug: string, locale: Locale): string {
  return `${localePrefix(locale)}/areas/${slug}`;
}

export function locationDirectoryPath(locale: Locale): string {
  return `${localePrefix(locale)}/areas`;
}

export function locationServicePath(
  kind: "areas" | "suburbs",
  placeSlug: string,
  serviceSlug: string,
  locale: Locale
): string {
  return `${localePrefix(locale)}/${kind}/${placeSlug}/${serviceSlug}`;
}

export function localizedStartingPrice(service: ServiceDetail): string {
  return service.startPrice.replace(/^From\s+/i, "");
}

export function locationLanguageUrls(
  kind: "areas" | "suburbs",
  placeSlug: string,
  serviceSlug?: string
) {
  const path = (locale: Locale) => serviceSlug
    ? locationServicePath(kind, placeSlug, serviceSlug, locale)
    : locationHubPath(placeSlug, locale);
  return { en: path("en"), ms: path("ms"), zh: path("zh") };
}

export function localizeExistingLocationHref(path: string, locale: Locale): string {
  if (locale === "en" || !path.startsWith("/")) return path;
  if (path === "/areas") return locationDirectoryPath(locale);
  const areaHub = /^\/areas\/([^/]+)\/?$/.exec(path);
  if (areaHub) return locationHubPath(areaHub[1], locale);
  const locationService = /^\/(areas|suburbs)\/([^/]+)\/([^/]+)\/?$/.exec(path);
  if (locationService && ALL_LOCATION_PAGE_SLUGS.includes(locationService[3] as (typeof ALL_LOCATION_PAGE_SLUGS)[number])) {
    return locationServicePath(locationService[1] as "areas" | "suburbs", locationService[2], locationService[3], locale);
  }
  if (path.startsWith("/services/")) return `${localePrefix(locale)}${path}`;
  return path;
}

export function localizedLocationServiceMetadata({
  placeName,
  service,
  locale,
  path,
  languageUrls,
}: {
  placeName: string;
  service: ServiceDetail;
  locale: Locale;
  path: string;
  languageUrls: { en: string; ms: string; zh: string };
}) {
  const localized = getLocalizedService(service, locale);
  const title = locale === "ms"
    ? `${localized.title} di ${placeName}`
    : locale === "zh"
      ? `${placeName}${localized.title}`
      : `${placeName} ${localized.title}`;
  const description = locale === "ms"
    ? `Tempah ${localized.title.toLowerCase()} di ${placeName}. Semak skop setempat dan harga diterbitkan, kemudian minta sebut harga jelas melalui WhatsApp.`
    : locale === "zh"
      ? `预约${placeName}${localized.title}。查看本地服务范围与已公布价格，并通过 WhatsApp 索取清晰报价。`
      : `Book ${localized.title.toLowerCase()} in ${placeName}. Review local scope and published pricing, then request a clear quote on WhatsApp.`;

  return buildMetadata({
    title,
    description,
    path,
    languageUrls,
    image: service.heroImage,
    ogLocale: locale === "ms" ? "ms_MY" : locale === "zh" ? "zh_MY" : "en_MY",
    ogAlternateLocales: locale === "ms" ? ["en_MY", "zh_MY"] : locale === "zh" ? ["en_MY", "ms_MY"] : ["ms_MY", "zh_MY"],
    keywords: [localized.title, `${localized.title} ${placeName}`, placeName],
  });
}

export function localizedLocationServiceFaqs(
  placeName: string,
  service: ServiceDetail,
  locale: Locale
): { q: string; a: string }[] {
  const localized = getLocalizedService(service, locale);
  const price = service.startPrice.replace(/^From\s+/i, "");
  if (locale === "ms") {
    return [
      { q: `Berapa cepat pasukan boleh sampai ke ${placeName} untuk ${localized.title}?`, a: `Masa ketibaan bergantung pada lokasi kru dan trafik. Sahkan alamat serta slot yang tersedia melalui WhatsApp sebelum tempahan.` },
      { q: `Kawasan manakah berhampiran ${placeName} yang diliputi?`, a: `Kami menyediakan servis di semua kawasan liputan yang disenaraikan. Hantar alamat tepat dan pin lokasi supaya pasukan boleh merancang akses serta masa ketibaan.` },
      { q: `Berapakah harga ${localized.title} di ${placeName}?`, a: `Harga permulaan yang diterbitkan ialah ${price}. Sebut harga akhir disahkan selepas skop, akses dan bahan diperiksa.` },
    ];
  }
  if (locale === "zh") {
    return [
      { q: `你们多久可以到${placeName}提供${localized.title}？`, a: `到达时间取决于团队位置和交通。预约前请通过 WhatsApp 确认地址与可用时段。` },
      { q: `${placeName}附近哪些地区可以服务？`, a: `我们在所列覆盖地区均提供服务。请发送准确地址和位置 Pin，方便团队安排进场与到达时间。` },
      { q: `${placeName}的${localized.title}费用是多少？`, a: `已公布的起价为 ${price}。最终报价会在确认工作范围、现场通道和材料后提供。` },
    ];
  }
  return [
    { q: `How soon can a team reach ${placeName} for ${localized.title}?`, a: `Arrival depends on crew location and traffic. Confirm your address and an available slot on WhatsApp before booking.` },
    { q: `Which nearby areas around ${placeName} do you cover?`, a: `We provide service throughout the listed coverage areas. Send the exact address and a location pin so the team can plan access and arrival timing.` },
    { q: `How much does ${localized.title} cost in ${placeName}?`, a: `The published starting price is ${price}. A final quote is confirmed after scope, access and materials are checked.` },
  ];
}
