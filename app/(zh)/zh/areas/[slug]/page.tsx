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
  const localized = getLocalizedArea(area, "zh");
  return buildMetadata({
    title: localized.metaTitle,
    description: localized.metaDesc,
    path: locationHubPath(area.slug, "zh"),
    languageUrls: locationLanguageUrls("areas", area.slug),
    ogLocale: "zh_MY",
    ogAlternateLocales: ["en_MY", "ms_MY"],
    keywords: [localized.name, `${localized.name} 家居服务`, `${localized.name} 空调服务`],
  });
}

export default async function ChineseAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = areaPages.find((item) => item.slug === slug);
  if (!area) notFound();
  const localized = getLocalizedArea(area, "zh");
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
