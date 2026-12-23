import { notFound } from "next/navigation";
import { areaPages } from "@/config/area-data";
import { getFAQSchema, getAreaPlaceSchema, getAreaServiceSchema } from "@/lib/seo";
import { buildAreaBundle } from "@/lib/location-bundles";
import { getLocalizedArea } from "@/lib/location-i18n";
import { LocaleAreaView } from "@/components/sections/locale-area-view";
import { CoverageMap } from "@/components/sections/coverage-map";
import { buildMetadata } from "@/lib/seo-meta";
import { locationHubPath, locationLanguageUrls } from "@/lib/location-localized-routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return areaPages.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = areaPages.find((item) => item.slug === slug);
  if (!area) return {};
  const localized = getLocalizedArea(area, "ms");
  return buildMetadata({
    title: localized.metaTitle,
    description: localized.metaDesc,
    path: locationHubPath(area.slug, "ms"),
    languageUrls: locationLanguageUrls("areas", area.slug),
    ogLocale: "ms_MY",
    ogAlternateLocales: ["en_MY", "zh_MY"],
    keywords: [localized.name, `servis rumah ${localized.name}`, `perkhidmatan rumah ${localized.name}`],
  });
}

export default async function MalayAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = areaPages.find((item) => item.slug === slug);
  if (!area) notFound();
  const localized = getLocalizedArea(area, "ms");
  const geo = areaPages.map((item) => ({ slug: item.slug, name: item.name, shortName: item.shortName, lat: item.lat, lng: item.lng }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(localized.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getAreaPlaceSchema(localized)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getAreaServiceSchema(localized)) }} />
      <LocaleAreaView slug={area.slug} landmarks={area.landmarks} bundle={buildAreaBundle(area)} localizedLinks />
      <CoverageMap highlightSlug={area.slug} areas={geo} />
    </>
  );
}
