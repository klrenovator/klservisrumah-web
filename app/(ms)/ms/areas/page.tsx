import { buildMetadata } from "@/lib/seo-meta";
import { LocalizedAreaDirectory } from "@/components/sections/localized-area-directory";
export const metadata = buildMetadata({
  title: "Kawasan Servis Aircond dan CCTV di KL, Selangor & Putrajaya",
  description: "Semak kawasan liputan servis aircond dan pemasangan CCTV di Kuala Lumpur, Selangor dan Putrajaya. Sahkan alamat dan ketersediaan servis sebelum tempahan.",
  path: "/ms/areas",
  languageUrls: { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" },
  ogLocale: "ms_MY",
  ogAlternateLocales: ["en_MY", "zh_MY"],
});

export default function MalayAreasDirectoryPage() {
  return <LocalizedAreaDirectory locale="ms" />;
}
