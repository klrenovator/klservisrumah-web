import React from "react";
import { notFound } from "next/navigation";
import { areaPages } from "@/config/area-data";
import { servicesData } from "@/config/services-data";
import { getFAQSchema, getLocalBusinessServiceSchema } from "@/lib/seo";
import { buildAreaBundle, buildAreaServicePairBundle, buildAreaSpecialtyLinks, buildServiceBundle, buildServiceLinks } from "@/lib/location-bundles";
import { getLocalizedArea } from "@/lib/location-i18n";
import { getLocalizedService } from "@/lib/service-i18n";
import { LocaleAreaServiceView } from "@/components/sections/locale-area-service-view";
import { LOCATION_LOCALE_SERVICE_SLUGS, locationLanguageUrls, locationServicePath, localizedLocationServiceFaqs, localizedLocationServiceMetadata, localizedStartingPrice } from "@/lib/location-localized-routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return areaPages.flatMap((area) => LOCATION_LOCALE_SERVICE_SLUGS.map((serviceSlug) => ({ slug: area.slug, serviceSlug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await params;
  const area = areaPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!area || !service) return {};
  const locale = "zh" as const;
  const path = locationServicePath("areas", area.slug, service.slug, locale);
  return localizedLocationServiceMetadata({
    placeName: getLocalizedArea(area, locale).name,
    service,
    locale,
    path,
    languageUrls: locationLanguageUrls("areas", area.slug, service.slug),
  });
}

export default async function ChineseAreaServicePage({ params }: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await params;
  const area = areaPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!area || !service || !LOCATION_LOCALE_SERVICE_SLUGS.includes(serviceSlug as (typeof LOCATION_LOCALE_SERVICE_SLUGS)[number])) notFound();

  const localizedArea = getLocalizedArea(area, "zh");
  const localizedService = getLocalizedService(service, "zh");
  const path = locationServicePath("areas", area.slug, service.slug, "zh");
  const faqs = localizedLocationServiceFaqs(localizedArea.name, service, "zh");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessServiceSchema(localizedArea, localizedService, path)) }} />
      <LocaleAreaServiceView
        areaSlug={area.slug}
        serviceSlug={service.slug}
        startPrice={localizedStartingPrice(service, "zh")}
        landmarks={area.landmarks}
        areaBundle={buildAreaBundle(area)}
        serviceBundle={buildServiceBundle(service)}
        pairBundle={buildAreaServicePairBundle(area, service)}
        specialtyLinks={buildAreaSpecialtyLinks(service.slug)}
        relatedLinks={buildServiceLinks(Object.values(servicesData).filter((item) => item.slug !== service.slug), (item) => `/areas/${area.slug}/${item.slug}`)}
      />
    </>
  );
}
