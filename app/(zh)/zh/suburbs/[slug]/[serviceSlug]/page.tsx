import React from "react";
import { notFound } from "next/navigation";
import { suburbPages } from "@/config/suburb-data";
import { servicesData } from "@/config/services-data";
import { SUBURB_ORIGINAL_SLUGS } from "@/config/suburb-twin-slugs.generated";
import { getFAQSchema, getLocalBusinessServiceSchema } from "@/lib/seo";
import { buildServiceBundle, buildServiceLinks, buildSuburbBundle, buildSuburbServicePairBundle } from "@/lib/location-bundles";
import { getLocalizedSuburb } from "@/lib/location-i18n";
import { suburbServicePath } from "@/lib/bp1-consolidation";
import { getLocalizedService } from "@/lib/service-i18n";
import { LocaleSuburbServiceView } from "@/components/sections/locale-suburb-service-view";
import { LOCATION_LOCALE_SERVICE_SLUGS, locationLanguageUrls, locationServicePath, localizedLocationServiceFaqs, localizedLocationServiceMetadata, localizedStartingPrice } from "@/lib/location-localized-routes";

export const dynamicParams = false;

export function generateStaticParams() {
  const kept = new Set(SUBURB_ORIGINAL_SLUGS);
  return suburbPages
    .filter((suburb) => kept.has(suburb.slug))
    .flatMap((suburb) => LOCATION_LOCALE_SERVICE_SLUGS.map((serviceSlug) => ({ slug: suburb.slug, serviceSlug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await params;
  const suburb = suburbPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!suburb || !service) return {};
  const locale = "zh" as const;
  const path = locationServicePath("suburbs", suburb.slug, service.slug, locale);
  return localizedLocationServiceMetadata({
    placeName: suburb.name,
    service,
    locale,
    path,
    languageUrls: locationLanguageUrls("suburbs", suburb.slug, service.slug),
  });
}

export default async function ChineseSuburbServicePage({ params }: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await params;
  const suburb = suburbPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!suburb || !service || !SUBURB_ORIGINAL_SLUGS.includes(slug) || !LOCATION_LOCALE_SERVICE_SLUGS.includes(serviceSlug as (typeof LOCATION_LOCALE_SERVICE_SLUGS)[number])) notFound();

  const localizedSuburb = getLocalizedSuburb(suburb, "zh");
  const localizedService = getLocalizedService(service, "zh");
  const path = locationServicePath("suburbs", suburb.slug, service.slug, "zh");
  const faqs = localizedLocationServiceFaqs(suburb.name, service, "zh");
  const relatedServices = Object.values(servicesData).filter((item) => item.slug !== service.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessServiceSchema(localizedSuburb, localizedService, path)) }} />
      <LocaleSuburbServiceView
        suburbSlug={suburb.slug}
        suburbName={suburb.name}
        serviceSlug={service.slug}
        startPrice={localizedStartingPrice(service, "zh")}
        landmarks={suburb.landmarks}
        nearby={suburb.nearbySuburbs.map((nearbySlug) => ({ slug: nearbySlug, name: suburbPages.find((item) => item.slug === nearbySlug)?.name ?? nearbySlug.replace(/-/g, " ") }))}
        suburbBundle={buildSuburbBundle(suburb)}
        serviceBundle={buildServiceBundle(service)}
        pairBundle={buildSuburbServicePairBundle(suburb, service)}
        otherServices={buildServiceLinks(relatedServices.slice(0, 12), (item) => suburbServicePath(suburb.slug, item.slug))}
      />
    </>
  );
}
