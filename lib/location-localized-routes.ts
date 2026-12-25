import { buildMetadata } from "@/lib/seo-meta";
import type { Locale } from "@/lib/i18n";
import type { ServiceDetail } from "@/config/services-data";
import { getLocalizedService } from "@/lib/service-i18n";
import { SERVICE_SLUGS } from "@/config/suburb-twin-slugs.generated";

// Every catalog service receives localized area/suburb routes. The generated
// slug list stays client-safe and is refreshed by gen:bp1-map in prebuild and
// predev, avoiding a services-data import in shared location UI modules.
export const LOCATION_LOCALE_SERVICE_SLUGS: readonly string[] = SERVICE_SLUGS;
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

export function localizedStartingPrice(service: ServiceDetail, locale?: Locale): string {
  const value = service.startPrice.replace(/^From\s+/i, "");
  if (/^quote required$/i.test(value)) {
    return locale === "ms" ? "Sebut harga diperlukan" : locale === "zh" ? "需报价" : "Quote required";
  }
  return value;
}

function isQuoteOnly(service: ServiceDetail): boolean {
  const hasNumericPrice = (value: string) => /RM\s*\d/i.test(value);
  return !hasNumericPrice(service.startPrice) && service.subServices.every((item) => !hasNumericPrice(item.price));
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
  const wallpaperTitles: Record<string, Record<Locale, string>> = {
    "wallpaper-installation": {
      en: `Wallpaper Installation in ${placeName}`,
      ms: `Pasang Kertas Dinding · ${placeName}`,
      zh: `墙纸安装 · ${placeName}`
    },
    "wallpaper-removal": {
      en: `Wallpaper Removal in ${placeName}`,
      ms: `Tanggalkan Kertas Dinding · ${placeName}`,
      zh: `拆除墙纸 · ${placeName}`
    }
  };
  const title = wallpaperTitles[service.slug]?.[locale] ?? (locale === "ms"
    ? `${localized.title} di ${placeName}`
    : locale === "zh"
      ? `${placeName}${localized.title}`
      : `${placeName} ${localized.title}`);
  const quoteOnly = isQuoteOnly(service);
  const description = locale === "ms"
    ? quoteOnly
      ? `Minta sebut harga ${localized.title.toLowerCase()} di ${placeName}. Skop, bahan dan akses disemak sebelum kerja dipersetujui.`
      : `Tempah ${localized.title.toLowerCase()} di ${placeName}. Semak skop setempat dan harga diterbitkan, kemudian minta sebut harga jelas melalui WhatsApp.`
    : locale === "zh"
      ? quoteOnly
        ? `索取${placeName}${localized.title}报价。确认施工前先核对范围、材料与现场通道。`
        : `预约${placeName}${localized.title}。查看本地服务范围与已公布价格，并通过 WhatsApp 索取清晰报价。`
      : quoteOnly
        ? `Request a quote for ${localized.title.toLowerCase()} in ${placeName}. Scope, materials and access are reviewed before work is agreed.`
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
  const quoteOnly = isQuoteOnly(service);
  const price = localizedStartingPrice(service, locale);
  if (locale === "ms") {
    return [
      ...(localized.faqs.slice(0, 2)),
      { q: `Bagaimana akses kerja ${localized.title} di ${placeName} disahkan?`, a: `Hantar alamat tepat, foto tapak dan butiran akses bangunan. Waktu serta kaedah kerja disahkan selepas skop dan keadaan lokasi disemak.` },
      { q: `Bagaimanakah harga ${localized.title} di ${placeName}?`, a: quoteOnly ? `Servis ini memerlukan sebut harga. Skop, bahan, ukuran dan akses disemak sebelum jumlah bertulis dipersetujui.` : `Harga permulaan yang diterbitkan ialah ${price}. Sebut harga akhir disahkan selepas skop, akses dan bahan diperiksa.` },
    ];
  }
  if (locale === "zh") {
    return [
      ...(localized.faqs.slice(0, 2)),
      { q: `在${placeName}安排${localized.title}要先确认什么？`, a: `请提供准确地址、现场照片和进场信息。施工时段与方法会在核对范围及现场条件后确认。` },
      { q: `${placeName}${localized.title}如何报价？`, a: quoteOnly ? `此服务需按现场报价。确认书面金额前会核对施工范围、材料、尺寸与通道。` : `已公布的起价为 ${price}。最终报价会在确认工作范围、现场通道和材料后提供。` },
    ];
  }
  return [
    ...localized.faqs.slice(0, 2),
    { q: `What should I provide to arrange ${localized.title} in ${placeName}?`, a: `Send the exact address, site photos and building-access details. The work method and timing are confirmed after the scope and site conditions are reviewed.` },
    { q: `How is ${localized.title} in ${placeName} quoted?`, a: quoteOnly ? `This service requires a quotation. Scope, materials, measurements and access are reviewed before a written amount is agreed.` : `The published starting price is ${price}. A final quote is confirmed after scope, access and materials are checked.` },
  ];
}
