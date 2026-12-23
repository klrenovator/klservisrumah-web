import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { areaPages } from "@/config/area-data";
import { suburbPages } from "@/config/suburb-data";
import { STANDALONE_SUBURB_PARENT_BY_SLUG } from "@/config/location-hierarchy";
import { hasAreaTwin } from "@/lib/bp1-consolidation";
import { getLocalizedArea } from "@/lib/location-i18n";
import type { Locale } from "@/lib/i18n";
import { getLocationHierarchy } from "@/lib/location-hierarchy";
import { locationHubPath, locationServicePath } from "@/lib/location-localized-routes";
import { locationIntentPath } from "@/lib/location-intent-paths";

const COPY: Record<Locale, {
  eyebrow: string;
  title: string;
  intro: string;
  check: string;
  children: string;
  standalone: string;
  aircon: string;
  cctv: string;
  airconInstall: string;
  cctvInstall: string;
  airconService: string;
  statewide: string;
  groupingNote: string;
}> = {
  en: {
    eyebrow: "Service coverage",
    title: "Aircon and CCTV coverage areas",
    intro: "We provide home services across the listed areas in Kuala Lumpur, Selangor and Putrajaya; a local office is not required in every area. Share your exact address so our team can plan dispatch.",
    check: "View area",
    children: "Neighbourhoods",
    standalone: "Standalone suburb service pages",
    aircon: "Broader aircon services",
    cctv: "Broader CCTV services",
    airconInstall: "Aircon installation",
    cctvInstall: "CCTV installation",
    airconService: "Aircon servicing",
    statewide: "Selangor-wide coverage",
    groupingNote: "These groups organize nearby locations for browsing; they are not office locations or official administrative boundaries. We serve the listed coverage areas; share your exact address so the team can coordinate access and arrival timing.",
  },
  ms: {
    eyebrow: "Kawasan liputan",
    title: "Kawasan liputan aircond dan CCTV",
    intro: "Kami menyediakan servis rumah di seluruh kawasan yang disenaraikan di KL, Selangor dan Putrajaya; pejabat tempatan tidak diperlukan di setiap kawasan. Kongsi alamat tepat supaya pasukan kami boleh merancang dispatch.",
    check: "Lihat kawasan",
    children: "Kejiranan berdekatan",
    standalone: "Halaman servis suburb tersendiri",
    aircon: "Servis aircond lain",
    cctv: "Servis CCTV lain",
    airconInstall: "Pemasangan aircond",
    cctvInstall: "Pemasangan CCTV",
    airconService: "Servis aircond berkala",
    statewide: "Liputan seluruh Selangor",
    groupingNote: "Kumpulan ini memudahkan carian lokasi berdekatan; ia bukan lokasi pejabat atau sempadan pentadbiran rasmi. Kami menyediakan servis di semua kawasan liputan yang disenaraikan; kongsi alamat tepat untuk menyelaras akses dan anggaran ketibaan.",
  },
  zh: {
    eyebrow: "服务覆盖范围",
    title: "空调与 CCTV 服务地区",
    intro: "我们在所列的吉隆坡、雪兰莪和布城地区提供家居服务；不需要在每个地区设立办公室。请提供准确地址，方便团队安排派工。",
    check: "查看地区",
    children: "附近社区",
    standalone: "独立郊区服务页面",
    aircon: "更多空调服务",
    cctv: "更多CCTV服务",
    airconInstall: "空调安装",
    cctvInstall: "CCTV安装",
    airconService: "空调保养",
    statewide: "雪兰莪全州覆盖",
    groupingNote: "这些分组用于浏览邻近地区，并非办公室所在地或正式行政边界。我们服务所列覆盖地区；请提供准确地址，以便团队协调进场与到达时间。",
  },
};

export function LocalizedAreaDirectory({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const hierarchy = getLocationHierarchy(locale);
  const standaloneSuburbs = suburbPages.filter((suburb) => !hasAreaTwin(suburb.slug));
  const statewide = standaloneSuburbs.find((suburb) => suburb.slug === "selangor");

  return (
    <div className="bg-white">
      <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full bg-sky-50 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">{copy.eyebrow}</span>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold tracking-tight text-[#075985] sm:text-5xl">{copy.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-base font-medium leading-7 text-slate-600">{copy.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label={copy.title}>
        <div className="grid gap-6 lg:grid-cols-2">
          {hierarchy.map((parent) => {
            const childAreas = parent.children
              .map((child) => areaPages.find((area) => area.slug === child.slug))
              .filter((area): area is (typeof areaPages)[number] => Boolean(area));
            const childSuburbs = standaloneSuburbs.filter(
              (suburb) => STANDALONE_SUBURB_PARENT_BY_SLUG[suburb.slug] === parent.slug,
            );
            return (
              <section key={parent.slug} className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
                <h2 className="flex items-center justify-between gap-3 text-xl font-extrabold text-[#075985]">
                  <Link className="hover:text-sky-700" href={locationHubPath(parent.slug, locale)}>{parent.name}</Link>
                  <Link href={locationHubPath(parent.slug, locale)} aria-label={`${copy.check}: ${parent.name}`} className="rounded-xl bg-white p-2 text-sky-700 shadow-sm">
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-500">{copy.check}</p>

                {childAreas.length > 0 && (
                  <div className="mt-5">
                    <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-500">{copy.children}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {childAreas.map((area) => {
                        const name = getLocalizedArea(area, locale).name;
                        return <li key={area.slug}><Link className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-[#075985] hover:border-sky-300" href={locationHubPath(area.slug, locale)}>{name}</Link></li>;
                      })}
                    </ul>
                  </div>
                )}

                {childSuburbs.length > 0 && (
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wide text-slate-500">{copy.standalone}</h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {childSuburbs.map((suburb) => (
                        <li key={suburb.slug} className="rounded-2xl border border-slate-200 bg-white p-4">
                          <h4 className="font-extrabold text-[#075985]">{suburb.name}</h4>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold">
                            <Link className="text-sky-700 hover:underline" href={locationIntentPath("suburbs", suburb.slug, "aircon-installation", locale)}>{copy.airconInstall}</Link>
                            <Link className="text-sky-700 hover:underline" href={locationIntentPath("suburbs", suburb.slug, "cctv-installation", locale)}>{copy.cctvInstall}</Link>
                            <Link className="text-sky-700 hover:underline" href={locationIntentPath("suburbs", suburb.slug, "aircon-servicing", locale)}>{copy.airconService}</Link>
                          </div>
                          <div className="mt-3 border-t border-slate-100 pt-3 text-xs font-semibold">
                            <Link className="text-slate-500 hover:text-sky-700" href={locationServicePath("suburbs", suburb.slug, "aircon", locale)}>{copy.aircon}</Link>
                            <span className="px-2 text-slate-300">·</span>
                            <Link className="text-slate-500 hover:text-sky-700" href={locationServicePath("suburbs", suburb.slug, "cctv", locale)}>{copy.cctv}</Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {statewide && (
          <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-[#075985]">{copy.statewide}</h2>
            <p className="mt-1 font-bold text-slate-600">{statewide.name}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
              <Link className="text-sky-700 hover:underline" href={locationServicePath("suburbs", statewide.slug, "aircon", locale)}>{copy.aircon}</Link>
              <Link className="text-sky-700 hover:underline" href={locationServicePath("suburbs", statewide.slug, "cctv", locale)}>{copy.cctv}</Link>
            </div>
          </section>
        )}
        <p className="mx-auto mt-8 max-w-4xl text-center text-sm font-semibold leading-6 text-slate-500">{copy.groupingNote}</p>
      </section>
    </div>
  );
}
