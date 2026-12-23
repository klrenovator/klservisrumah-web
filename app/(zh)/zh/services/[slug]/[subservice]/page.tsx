import React from "react";
import { notFound } from "next/navigation";
import { servicesData } from "@/config/services-data";
import { clusterPages } from "@/config/content-data";
import { LocaleServiceClusterPage } from "@/components/sections/locale-service-cluster-page";
import { getLocalizedService } from "@/lib/service-i18n";
import { buildMetadata } from "@/lib/seo-meta";
import {
  LocaleSpecialtyPage,
  localeSpecialtyPaths,
  localeSpecialtyStaticParams,
} from "@/components/sections/locale-specialty-page";
import { getSpecialtyLocaleContent } from "@/config/specialty-locale-content";
import { CCTV_PAGE_IDS, CCTV_PAGES } from "@/config/cctv-catalog";
import { CctvDetailPage } from "@/components/cctv/cctv-detail-page";

/**
 * Real, indexable Chinese (ZH) specialty pages for the priority
 * Painting + Ceiling tranche. Each carries a real three-way hreflang cluster
 * (EN/MS/ZH). Only specialties with an authored native block render here;
 * everything else is a true 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...localeSpecialtyStaticParams("zh"),
    ...CCTV_PAGE_IDS.map((subservice) => ({ slug: "cctv", subservice })),
    ...clusterPages.filter((page) => page.i18n?.zh).map((page) => ({ slug: String(page.relatedServiceSlug), subservice: page.slug })),
  ];
}

export async function generateMetadata(props: { params: Promise<{ slug: string; subservice: string }> }) {
  const { slug, subservice } = await props.params;
  const service = servicesData[slug];
  if (!service) return {};
  const cluster = clusterPages.find((page) => page.relatedServiceSlug === slug && page.slug === subservice);
  if (cluster?.i18n?.zh?.title && cluster.i18n.zh.intro) {
    return buildMetadata({
      title: cluster.i18n.zh.title,
      description: cluster.i18n.zh.intro,
      path: `/zh/services/${slug}/${subservice}`,
      image: service.heroImage,
      languageUrls: localeSpecialtyPaths(slug, subservice),
      ogLocale: "zh_MY",
      ogAlternateLocales: ["en_MY", "ms_MY"],
      keywords: [cluster.i18n.zh.title, `${cluster.i18n.zh.title} 吉隆坡`, service.title],
    });
  }
  const cctvPage = slug === "cctv" ? CCTV_PAGES[subservice] : undefined;
  if (cctvPage) {
    const content = cctvPage.zh;
    return buildMetadata({ title: `${content.name} | CCTV 吉隆坡与雪兰莪`, description: content.overview, path: `/zh/services/cctv/${subservice}`, image: service.heroImage, languageUrls: localeSpecialtyPaths("cctv", subservice), ogLocale: "zh_MY", ogAlternateLocales: ["en_MY", "ms_MY"], keywords: [content.name, `${content.name} 吉隆坡`, `${content.name} 雪兰莪`] });
  }
  const content = getSpecialtyLocaleContent(slug, subservice, "zh");
  if (!content) return {};
  const localized = getLocalizedService(service, "zh");
  return buildMetadata({
    title: content.metaTitle,
    description: content.metaDesc,
    path: `/zh/services/${slug}/${subservice}`,
    image: service.heroImage,
    languageUrls: localeSpecialtyPaths(slug, subservice),
    ogLocale: "zh_MY",
    ogAlternateLocales: ["en_MY", "ms_MY"],
    keywords: [content.name, `${content.name} 吉隆坡`, `${content.name} 雪兰莪`, localized.title],
  });
}

export default async function ZhSpecialtyPage(props: { params: Promise<{ slug: string; subservice: string }> }) {
  const { slug, subservice } = await props.params;
  if (!servicesData[slug]) notFound();
  if (slug === "cctv" && CCTV_PAGES[subservice]) return <CctvDetailPage locale="zh" slug={subservice} />;
  const cluster = clusterPages.find((page) => page.relatedServiceSlug === slug && page.slug === subservice);
  if (cluster?.i18n?.zh) return <LocaleServiceClusterPage page={cluster} locale="zh" />;
  const hasContent = Boolean(getSpecialtyLocaleContent(slug, subservice, "zh"));
  if (!hasContent) notFound();
  return <LocaleSpecialtyPage locale="zh" slug={slug} subservice={subservice} />;
}
