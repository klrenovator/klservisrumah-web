import React from "react";
import { buildMetadata } from "@/lib/seo-meta";
import { notFound } from "next/navigation";
import { areaPages } from "@/config/area-data";
import { isQuoteOnlyService, servicesData } from "@/config/services-data";
import { getFAQSchema, getLocalBusinessServiceSchema } from "@/lib/seo";
import { buildAreaBundle, buildAreaServicePairBundle, buildAreaSpecialtyLinks, buildServiceBundle, buildServiceLinks } from "@/lib/location-bundles";
import { LocaleAreaServiceView } from "@/components/sections/locale-area-service-view";
import { LOCATION_LOCALE_SERVICE_SLUGS, locationLanguageUrls } from "@/lib/location-localized-routes";

// Every valid param is enumerated in `generateStaticParams()`, so anything
// else must 404 rather than be rendered on demand and cached as a 200
// (a soft 404). See `app/[lang]/[[...slug]]/page.tsx` for the full rationale.
export const dynamicParams = false;

export function generateStaticParams() {
  return areaPages.flatMap((area) => Object.keys(servicesData).map((serviceSlug) => ({ slug: area.slug, serviceSlug })));
}

export async function generateMetadata(props: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await props.params;
  const area = areaPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!area || !service) return {};
  return buildMetadata({
    // Lead with the location so long service names cannot truncate the local
    // intent or collide with another area in search results.
    title: `${area.name} ${service.title}`,
    description: isQuoteOnlyService(service)
      ? `Request a quote for ${service.title.toLowerCase()} in ${area.name}. Scope, materials and access are reviewed before work is agreed.`
      : `Book ${service.title.toLowerCase()} in ${area.name}. Review local scope and upfront pricing, then request a clear quote on WhatsApp.`,

    path: `/areas/${area.slug}/${service.slug}`,
    ...(LOCATION_LOCALE_SERVICE_SLUGS.includes(service.slug as (typeof LOCATION_LOCALE_SERVICE_SLUGS)[number])
      ? { languageUrls: locationLanguageUrls("areas", area.slug, service.slug) }
      : {}),
    image: service.heroImage
  });
}

export default async function AreaServicePage(props: { params: Promise<{ slug: string; serviceSlug: string }> }) {
  const { slug, serviceSlug } = await props.params;
  const area = areaPages.find((item) => item.slug === slug);
  const service = servicesData[serviceSlug];
  if (!area || !service) notFound();

  // Canonical English FAQ set for structured data; the visible page body is
  // rendered in the visitor's active language by the client wrapper.
  const faqs = [
    { q: `How fast can you reach ${area.name} for ${service.title}?`, a: `Timing depends on crew location and traffic, but ${area.name} is part of our active KL & Selangor dispatch coverage. Same-day slots are offered when available.` },
    { q: `Which ${area.name} neighbourhoods do you cover?`, a: `We cover key landmarks and neighbourhoods including ${area.landmarks.join(", ")}. Send your exact address on WhatsApp to confirm.` },
    { q: `How much does ${service.title} cost in ${area.name}?`, a: isQuoteOnlyService(service) ? `This service requires a quote. Scope, materials, measurements and access are reviewed before a written amount is agreed.` : `${service.title} starts from ${service.startPrice}. Final price is confirmed at our published fair rate after scope, access and materials are checked.` },
    // BP-1 phase 1 — near-me consolidation.
    //
    // The 1,073 `/areas/<area>/<svc>/near-me` pages 301 here, and their only
    // substantive content was this three-question block about proximity and
    // dispatch. A redirect passes URL equity but not on-page content, so the
    // questions are absorbed here instead of being dropped: the same intent
    // ("is <service> available near me in <area>?") is still answered, on the
    // canonical page, in both the visible copy (LocaleAreaServiceView) and this
    // FAQPage markup. Keeping the wording identical to the retired pages means
    // the answer a searcher saw before the migration is still the answer they
    // get after it.
    { q: `Is ${service.title} available near me in ${area.name}?`, a: `Yes. We cover ${area.name} and nearby landmarks such as ${area.landmarks.slice(0, 4).join(", ")}.` },
    { q: "How do I confirm nearest dispatch?", a: "Send your exact address or pin location on WhatsApp so we can check the closest available crew." },
    { q: "Will near-me pricing be higher?", a: isQuoteOnlyService(service) ? "Request a quote using the exact address and agreed scope. Any access or travel factors will be explained before work is approved." : "No arbitrary uplift. Prices stay the same fair rate, with travel or access factors stated before work begins." }
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessServiceSchema(area, service, `/areas/${area.slug}/${service.slug}`)) }} />

      <LocaleAreaServiceView
        areaSlug={area.slug}
        serviceSlug={service.slug}
        startPrice={service.startPrice}
        landmarks={area.landmarks}
        areaBundle={buildAreaBundle(area)}
        serviceBundle={buildServiceBundle(service)}
        pairBundle={buildAreaServicePairBundle(area, service)}
        specialtyLinks={buildAreaSpecialtyLinks(service.slug)}
        relatedLinks={buildServiceLinks(
          Object.values(servicesData).filter((item) => item.slug !== service.slug),
          (item) => `/areas/${area.slug}/${item.slug}`
        )}
      />
    </>
  );
}
