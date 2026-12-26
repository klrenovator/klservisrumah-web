import type { Locale } from "@/lib/i18n";
import { areaPages } from "@/config/area-data";
import { servicesData } from "@/config/services-data";
import { getLocalizedArea } from "@/lib/location-i18n";
import { getLocalizedService } from "@/lib/service-i18n";
import { getSpecialtyLocaleContent } from "@/config/specialty-locale-content";
import { areaSpecialtySubserviceSlugs } from "@/lib/location-subservice-routes";
import { slugify } from "@/lib/utils";
import { areaSpecialtyPath, areaSpecialtyLanguageUrls } from "@/lib/location-subservice-routes";
import { buildMetadata } from "@/lib/seo-meta";

export type AreaSpecialtyParams = {
  areaSlug: string;
  serviceSlug: string;
  subserviceSlug: string;
};

export const UNSUPPORTED_CLAIM_PATTERNS: Record<Locale, RegExp[]> = {
  en: [/warrant|guarantee|certif|licen[cs]ed|registered electrician|ST-?registered|insured|insurance|thermal imag|same[- ]day|100\s*%|permanent|never walk|fully insured|we supply|we stock|available from|leak[- ]free|watertight|RM\s*\d/i],
  ms: [/jaminan|sijil|certif|berlesen|berdaftar|insurans|pengimejan terma|hari yang sama|100\s*%|kalis bocor|bebas bocor|kekal|terlatih|kami membekal|tersedia daripada|RM\s*\d/i],
  zh: [/保修|质保|保证|认证|持牌|注册电工|ST(?:\s|$)|保险|热成像|当天|永久|100\s*%|终身|我们供应|提供品牌|不漏水|不渗漏|防漏|RM\s*\d/i],
};

function safePublishedCopy(locale: Locale, value: string): string {
  return value
    .split(/(?<=[.!?。！？])\s*/u)
    .filter((sentence) => sentence.trim() && !UNSUPPORTED_CLAIM_PATTERNS[locale].some((pattern) => pattern.test(sentence)))
    .join(" ")
    .trim();
}

export function areaSpecialtyStaticParams() {
  return areaPages.flatMap((area) => Object.entries(servicesData).flatMap(([serviceSlug, service]) =>
    areaSpecialtySubserviceSlugs(serviceSlug).map((subserviceSlug) => {
      if (!service.subServices.some((sub) => slugify(sub.name) === subserviceSlug)) {
        throw new Error(`Unknown area specialty ${serviceSlug}/${subserviceSlug}`);
      }
      return { areaSlug: area.slug, serviceSlug, subserviceSlug };
    })
  ));
}

export function resolveAreaSpecialty(params: AreaSpecialtyParams, locale: Locale) {
  const area = areaPages.find((item) => item.slug === params.areaSlug);
  const service = servicesData[params.serviceSlug];
  const sub = service?.subServices.find((item) => slugify(item.name) === params.subserviceSlug);
  if (!area || !service || !sub || !areaSpecialtySubserviceSlugs(params.serviceSlug).includes(params.subserviceSlug)) return null;

  const localizedArea = getLocalizedArea(area, locale);
  const localizedService = getLocalizedService(service, locale);
  const subIndex = service.subServices.findIndex((item) => item.name === sub.name);
  const localizedSub = localizedService.subServices[subIndex] ?? sub;
  const localeBlock = locale === "en" ? undefined : getSpecialtyLocaleContent(service.slug, params.subserviceSlug, locale);
  if (locale !== "en" && !localeBlock) return null;

  const contentName = localeBlock?.name ?? sub.name;
  const fallbackCopy = locale === "ms"
    ? `Skop bagi kerja ${contentName.toLowerCase()} ditentukan selepas keadaan sedia ada, ukuran, bahan, akses dan kerja yang diperlukan disemak.`
    : locale === "zh"
      ? `此页介绍${contentName}。须先核对现有状况、尺寸、材料、进场条件及所需工作，再确认施工范围。`
      : `This page covers ${contentName.toLowerCase()}. Confirm the existing condition, measurements, materials, access and requested work before setting the scope.`;
  const content = {
    name: contentName,
    tagline: safePublishedCopy(locale, localeBlock?.tagline ?? sub.desc) || fallbackCopy,
    description: safePublishedCopy(locale, localeBlock?.description ?? sub.desc) || fallbackCopy,
    highlights: (localeBlock?.highlights ?? []).map((item) => safePublishedCopy(locale, item)).filter(Boolean),
    process: (localeBlock?.process ?? []).flatMap((step) => {
      const title = safePublishedCopy(locale, step.title);
      const desc = safePublishedCopy(locale, step.desc);
      return title && desc ? [{ ...step, title, desc }] : [];
    }),
    faqs: (localeBlock?.faqs ?? []).flatMap((faq) => {
      const q = safePublishedCopy(locale, faq.q);
      const a = safePublishedCopy(locale, faq.a);
      return q && a ? [{ q, a }] : [];
    }),
  };
  const path = areaSpecialtyPath(area.slug, service.slug, params.subserviceSlug, locale);

  return {
    area,
    service,
    sub,
    localizedArea,
    localizedService,
    localizedSub,
    content,
    path,
    languages: areaSpecialtyLanguageUrls(area.slug, service.slug, params.subserviceSlug),
  };
}

export function buildAreaSpecialtyMetadata(params: AreaSpecialtyParams, locale: Locale) {
  const data = resolveAreaSpecialty(params, locale);
  if (!data) return {};

  const title = locale === "en"
    ? `${data.localizedArea.name} ${data.content.name}`
    : locale === "ms"
      ? `${data.localizedArea.name} — ${data.content.name}`
      : `${data.localizedArea.name} · ${data.content.name}`;
  const description = locale === "en"
    ? `Scope for ${data.content.name.toLowerCase()} in ${data.localizedArea.name}. Share photos, measurements and access details for a site review before requesting a quote.`
    : locale === "ms"
      ? `Skop ${data.content.name.toLowerCase()} di ${data.localizedArea.name}. Hantar foto, ukuran dan butiran akses untuk semakan tapak sebelum meminta sebut harga.`
      : `了解${data.localizedArea.name}${data.content.name}的施工范围。提供照片、尺寸和进场资料，以便核对现场情况后索取报价。`;

  return buildMetadata({
    title,
    description,
    path: data.path,
    image: data.service.heroImage,
    languageUrls: data.languages,
    ogLocale: locale === "ms" ? "ms_MY" : locale === "zh" ? "zh_MY" : "en_MY",
    ogAlternateLocales: locale === "ms" ? ["en_MY", "zh_MY"] : locale === "zh" ? ["en_MY", "ms_MY"] : ["ms_MY", "zh_MY"],
    keywords: [data.content.name, `${data.content.name} ${data.localizedArea.name}`, data.localizedArea.name],
  });
}
