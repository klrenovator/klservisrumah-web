import { notFound } from "next/navigation";
import { LocationIntentPage } from "@/components/sections/location-intent-page";
import { locationIntentExists, locationIntentMetadata, locationIntentStaticParams } from "@/lib/location-intent-routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return locationIntentStaticParams("areas");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!locationIntentExists("areas", slug)) return {};
  return locationIntentMetadata({ kind: "areas", placeSlug: slug, intentSlug: "aircon-installation", locale: "en" });
}

export default async function LocationIntentRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!locationIntentExists("areas", slug)) notFound();
  return <LocationIntentPage locale="en" kind="areas" placeSlug={slug} intentSlug="aircon-installation" />;
}
