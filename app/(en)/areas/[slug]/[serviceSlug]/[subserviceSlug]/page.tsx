import { AreaSpecialtyPage } from "@/components/sections/area-specialty-page";
import { areaSpecialtyStaticParams, buildAreaSpecialtyMetadata } from "@/lib/area-specialty-page-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return areaSpecialtyStaticParams().map(({ areaSlug, serviceSlug, subserviceSlug }) => ({ slug: areaSlug, serviceSlug, subserviceSlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; serviceSlug: string; subserviceSlug: string }> }) {
  const { slug, serviceSlug, subserviceSlug } = await params;
  return buildAreaSpecialtyMetadata({ areaSlug: slug, serviceSlug, subserviceSlug }, "en");
}

export default async function EnglishAreaSpecialtyRoute({ params }: { params: Promise<{ slug: string; serviceSlug: string; subserviceSlug: string }> }) {
  const { slug, serviceSlug, subserviceSlug } = await params;
  return <AreaSpecialtyPage params={{ areaSlug: slug, serviceSlug, subserviceSlug }} locale="en" />;
}
