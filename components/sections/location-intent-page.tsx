import Link from "next/link";
import { MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { areaPages } from "@/config/area-data";
import { suburbPages } from "@/config/suburb-data";
import { AIRCON_PRICE_ROWS, airconPriceLabel } from "@/config/aircon-pricing";
import { servicesData } from "@/config/services-data";
import { CCTV_PAGES } from "@/config/cctv-catalog";
import { getLocalizedArea, getLocalizedSuburb } from "@/lib/location-i18n";
import { getLocalizedService } from "@/lib/service-i18n";
import { getAreaParent, getSuburbParent } from "@/lib/location-hierarchy";
import { getFAQSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { locationDirectoryPath, locationServicePath } from "@/lib/location-localized-routes";
import { LOCATION_INTENT_SLUGS, locationIntentPath, type LocationIntentSlug, type LocationKind } from "@/lib/location-intent-routes";
import type { Locale } from "@/lib/i18n";

const SERVICE_LABELS: Record<LocationIntentSlug, Record<Locale, string>> = {
  "aircon-installation": { en: "Aircon Installation", ms: "Pemasangan Aircond", zh: "空调安装" },
  "cctv-installation": { en: "CCTV Installation", ms: "Pemasangan CCTV", zh: "CCTV安装" },
  "aircon-servicing": { en: "Aircon Servicing", ms: "Servis Aircond", zh: "空调保养" },
};

const COPY: Record<Locale, {
  directory: string;
  priceHeading: string;
  priceBasis: string;
  landmarks: string;
  localContext: string;
  cta: string;
  more: string;
  coverage: string;
  access: string;
  faq: (intent: LocationIntentSlug, place: string, price: string, landmarks: string[]) => { q: string; a: string }[];
  intro: Record<LocationIntentSlug, (place: string, landmarks: string[]) => string>;
  disclaimer: Record<LocationIntentSlug, string>;
}> = {
  en: {
    directory: "Coverage areas", priceHeading: "Published pricing guide", priceBasis: "Listed price basis", landmarks: "Local landmarks and property context", localContext: "Local area context", cta: "Request a quote", more: "Related location services", coverage: "Service across listed coverage areas", access: "Share your exact address and building-access details so our team can coordinate dispatch and arrival timing.",
    intro: {
      "aircon-installation": (place, marks) => `Plan a new aircon installation in ${place}${marks.length ? `, including homes near ${marks.slice(0, 3).join(", ")}` : ""}. We check unit capacity, mounting position and service routes against the property before confirming the work scope.`,
      "cctv-installation": (place, marks) => `Plan CCTV installation in ${place}${marks.length ? `, including properties around ${marks.slice(0, 3).join(", ")}` : ""}. Camera views, recorder capacity, cable paths and building access are reviewed as one system.`,
      "aircon-servicing": (place, marks) => `Book routine aircon servicing in ${place}${marks.length ? `, including homes near ${marks.slice(0, 3).join(", ")}` : ""}. Service scope is matched to the unit type and condition; repairs and replacement parts are quoted separately.`,
    },
    disclaimer: {
      "aircon-installation": "The published installation rate is for the listed installation scope. Equipment supply and material quantities are not stated as included; confirm them in the written quotation.",
      "cctv-installation": "The starting price applies only to listed IP package configurations. Analog systems and unlisted camera counts or equipment combinations require a custom quotation.",
      "aircon-servicing": "Rates are per unit and visit for the listed equipment bands. Chemical cleaning, repairs, refrigerant and replacement parts have their own published scope or quotation.",
    },
    faq: (intent, place, price, marks) => {
      const label = SERVICE_LABELS[intent].en;
      return [
        { q: `What does ${label} in ${place} cost?`, a: `The published starting or unit rate is ${price}. The final written quotation confirms the exact scope, equipment, access and any separately priced materials.` },
        { q: `Do you serve homes and buildings around ${place}?`, a: `Yes. We provide service across our listed coverage areas, including ${marks.slice(0, 3).join(", ") || place}. Share the exact address and building-access details so the dispatch team can plan the visit.` },
        { q: `Does this page include repairs or extra work?`, a: intent === "aircon-servicing" ? "Routine servicing is the focus of this page. Chemical cleaning, fault diagnosis, repairs and parts are separate scopes and are confirmed before work begins." : intent === "aircon-installation" ? "This page covers new installation. Unit supply, additional materials, dismantling, relocation and repair work are separate unless itemized in the quotation." : "This page covers CCTV installation. Repairs, maintenance, extra cable, network upgrades and non-listed configurations are separate scopes, not assumed in the starting package." },
      ];
    },
  },
  ms: {
    directory: "Kawasan liputan", priceHeading: "Panduan harga diterbitkan", priceBasis: "Asas harga disenaraikan", landmarks: "Mercu tanda dan konteks hartanah", localContext: "Konteks kawasan setempat", cta: "Minta sebut harga", more: "Servis lokasi berkaitan", coverage: "Servis di semua kawasan liputan disenaraikan", access: "Kongsi alamat tepat dan butiran akses bangunan supaya pasukan kami boleh menyelaras dispatch dan anggaran ketibaan.",
    intro: {
      "aircon-installation": (place, marks) => `Rancang pemasangan aircond baharu di ${place}${marks.length ? `, termasuk rumah berhampiran ${marks.slice(0, 3).join(", ")}` : ""}. Kapasiti unit, kedudukan pemasangan dan laluan servis disemak mengikut hartanah sebelum skop disahkan.`,
      "cctv-installation": (place, marks) => `Rancang pemasangan CCTV di ${place}${marks.length ? `, termasuk hartanah sekitar ${marks.slice(0, 3).join(", ")}` : ""}. Sudut kamera, kapasiti perakam, laluan kabel dan akses bangunan dinilai sebagai satu sistem.`,
      "aircon-servicing": (place, marks) => `Tempah servis aircond berkala di ${place}${marks.length ? `, termasuk rumah berhampiran ${marks.slice(0, 3).join(", ")}` : ""}. Skop dipadankan dengan jenis dan keadaan unit; pembaikan serta alat ganti disebut harga berasingan.`,
    },
    disclaimer: {
      "aircon-installation": "Kadar pemasangan diterbitkan untuk skop yang disenaraikan. Bekalan unit dan kuantiti bahan tidak dinyatakan sebagai termasuk; sahkan dalam sebut harga bertulis.",
      "cctv-installation": "Harga permulaan hanya terpakai pada konfigurasi pakej IP yang disenaraikan. Sistem analog dan kuantiti atau gabungan peralatan lain memerlukan sebut harga tersuai.",
      "aircon-servicing": "Kadar adalah bagi setiap unit dan lawatan mengikut jalur peralatan yang disenaraikan. Cucian kimia, pembaikan, bahan pendingin dan alat ganti mempunyai skop atau sebut harga berasingan.",
    },
    faq: (intent, place, price, marks) => {
      const label = SERVICE_LABELS[intent].ms;
      return [
        { q: `Berapakah kos ${label.toLowerCase()} di ${place}?`, a: `Harga permulaan atau kadar unit yang diterbitkan ialah ${price}. Sebut harga bertulis akhir mengesahkan skop, peralatan, akses dan bahan yang dikenakan berasingan.` },
        { q: `Adakah servis disediakan di rumah dan bangunan sekitar ${place}?`, a: `Ya. Kami menyediakan servis di semua kawasan liputan yang disenaraikan, termasuk ${marks.slice(0, 3).join(", ") || place}. Kongsi alamat tepat dan butiran akses supaya pasukan dispatch boleh merancang lawatan.` },
        { q: "Adakah pembaikan atau kerja tambahan termasuk dalam halaman ini?", a: intent === "aircon-servicing" ? "Halaman ini memfokuskan servis berkala. Cucian kimia, diagnosis kerosakan, pembaikan dan alat ganti ialah skop berasingan yang disahkan sebelum kerja bermula." : intent === "aircon-installation" ? "Halaman ini memfokuskan pemasangan baharu. Bekalan unit, bahan tambahan, pembongkaran, pindahan dan pembaikan adalah berasingan kecuali diperincikan dalam sebut harga." : "Halaman ini memfokuskan pemasangan CCTV. Pembaikan, penyelenggaraan, kabel tambahan, naik taraf rangkaian dan konfigurasi tidak tersenarai ialah skop berasingan." },
      ];
    },
  },
  zh: {
    directory: "服务覆盖地区", priceHeading: "公开价格指南", priceBasis: "价格计费依据", landmarks: "当地地标与物业情况", localContext: "当地服务信息", cta: "索取报价", more: "相关地区服务", coverage: "所列覆盖地区均提供服务", access: "请提供准确地址和楼宇进出信息，方便团队安排派工与到达时间。",
    intro: {
      "aircon-installation": (place, marks) => `规划${place}空调新安装${marks.length ? `，包括${marks.slice(0, 3).join("、")}附近的住宅` : ""}。确认施工前，会按物业情况核对机型匹数、安装位置与管线走向。`,
      "cctv-installation": (place, marks) => `规划${place}CCTV安装${marks.length ? `，包括${marks.slice(0, 3).join("、")}周边物业` : ""}。摄像头视角、录像机容量、布线路径与楼宇进出会一并考虑。`,
      "aircon-servicing": (place, marks) => `预约${place}空调定期保养${marks.length ? `，包括${marks.slice(0, 3).join("、")}附近住宅` : ""}。服务范围按机型与设备状况确定；维修与更换零件另行报价。`,
    },
    disclaimer: {
      "aircon-installation": "公开安装费适用于列明的安装范围。价格表未说明主机供应或材料数量包含在内，请在书面报价中确认。",
      "cctv-installation": "起价仅适用于已列出的IP套餐配置。模拟系统、未列摄像头数量或其他设备组合需定制报价。",
      "aircon-servicing": "价格按列明机型档位，以每台每次上门计算。化学清洗、维修、雪种与零件属于另行列价或报价的范围。",
    },
    faq: (intent, place, price, marks) => {
      const label = SERVICE_LABELS[intent].zh;
      return [
        { q: `${place}${label}多少钱？`, a: `已公布的起价或单台价格为${price}。最终书面报价会确认具体范围、设备、进场条件及另计材料。` },
        { q: `${place}附近住宅和楼宇都能提供服务吗？`, a: `可以。我们在所列覆盖地区提供服务，包括${marks.slice(0, 3).join("、") || place}。请提供准确地址和楼宇进出信息，方便团队安排派工。` },
        { q: "此页面包含维修或额外工程吗？", a: intent === "aircon-servicing" ? "本页重点是定期保养。化学清洗、故障诊断、维修和零件属于不同范围，会在开工前另行确认。" : intent === "aircon-installation" ? "本页重点是新安装。主机供应、额外材料、拆机、搬迁和维修不默认包含，除非报价逐项列明。" : "本页重点是CCTV安装。维修、保养、额外线缆、网络升级及未列配置属于另行报价范围。" },
      ];
    },
  },
};

function equipmentName(unit: string, locale: Locale): string {
  const names: Record<string, Record<Locale, string>> = {
    wall: { en: "Wall-mounted", ms: "Unit dinding", zh: "壁挂机" },
    cassette: { en: "Ceiling cassette", ms: "Kaset siling", zh: "天花卡式机" },
    "floor-standing": { en: "Floor-standing", ms: "Jenis berdiri", zh: "立柜式" },
  };
  return names[unit]?.[locale] ?? unit;
}

function priceRows(intent: LocationIntentSlug, locale: Locale) {
  if (intent === "cctv-installation") return [];
  const rows = AIRCON_PRICE_ROWS.filter((row) => intent === "aircon-installation"
    ? row.service === "installation"
    : row.service === "servicing" || row.service === "chemical-wash");
  return rows.map((row) => ({
    label: `${row.service === "chemical-wash"
      ? (locale === "ms" ? "Cucian kimia" : locale === "zh" ? "化学清洗" : "Chemical wash")
      : (locale === "ms" ? "Servis biasa" : locale === "zh" ? "常规保养" : row.serviceLabel)} · ${equipmentName(row.unit, locale)} ${row.capacity ?? ""}`.trim(),
    price: airconPriceLabel(row, locale),
    basis: locale === "ms" ? "setiap unit / lawatan" : locale === "zh" ? "每台 / 每次上门" : row.chargeUnit,
  }));
}

function priceHeadline(intent: LocationIntentSlug, locale: Locale): string {
  if (intent === "aircon-installation") return locale === "ms" ? "RM 360 dan seterusnya" : locale === "zh" ? "RM 360起" : "From RM 360";
  if (intent === "aircon-servicing") return locale === "ms" ? "RM 120 dan seterusnya" : locale === "zh" ? "RM 120起" : "From RM 120";
  const localized = getLocalizedService(servicesData.cctv, locale);
  return localized.startPrice;
}

export function LocationIntentPage({
  locale,
  kind,
  placeSlug,
  intentSlug,
}: {
  locale: Locale;
  kind: LocationKind;
  placeSlug: string;
  intentSlug: LocationIntentSlug;
}) {
  const basePlace = kind === "areas"
    ? areaPages.find((item) => item.slug === placeSlug)
    : suburbPages.find((item) => item.slug === placeSlug);
  if (!basePlace) return null;
  const place = kind === "areas" ? getLocalizedArea(basePlace as (typeof areaPages)[number], locale) : getLocalizedSuburb(basePlace as (typeof suburbPages)[number], locale);
  const copy = COPY[locale];
  const serviceLabel = SERVICE_LABELS[intentSlug][locale];
  const marks = place.landmarks;
  const localContext = "description" in place ? place.description : place.housingProfile;
  const price = priceHeadline(intentSlug, locale);
  const rows = priceRows(intentSlug, locale);
  const parent = kind === "areas" ? getAreaParent(placeSlug, locale) : getSuburbParent(placeSlug, locale);
  const currentPath = locationIntentPath(kind, placeSlug, intentSlug, locale);
  const faqs = copy.faq(intentSlug, place.name, price, marks);
  const title = locale === "zh" ? `${place.name}${serviceLabel}` : `${serviceLabel} ${locale === "ms" ? "di" : "in"} ${place.name}`;
  const broadServiceSlug = intentSlug === "cctv-installation" ? "cctv" : "aircon";
  const broadServiceLabel = intentSlug === "cctv-installation"
    ? (locale === "ms" ? "Servis CCTV berkaitan" : locale === "zh" ? "相关CCTV服务" : "Broader CCTV services")
    : (locale === "ms" ? "Servis aircond berkaitan" : locale === "zh" ? "相关空调服务" : "Broader aircon services");
  const relatedIntents = LOCATION_INTENT_SLUGS.filter((slug) => slug !== intentSlug);

  const breadcrumbItems = [
    { label: copy.directory, href: locationDirectoryPath(locale) },
    ...(parent ? [{ label: parent.name, href: `/${locale === "en" ? "" : `${locale}/`}areas/${parent.slug}` }] : []),
    { label: place.name, href: kind === "areas" ? `/${locale === "en" ? "" : `${locale}/`}areas/${placeSlug}` : currentPath },
    { label: serviceLabel, href: currentPath },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />
      <Breadcrumbs items={breadcrumbItems} />
      <section className="bg-gradient-to-b from-slate-50 to-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-sky-700"><MapPin className="h-4 w-4" />{place.name}</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#075985] sm:text-5xl">{title}</h1>
            <p className="mt-5 text-base font-semibold leading-7 text-slate-700">{copy.intro[intentSlug](place.name, marks)}</p>
            <p className="mt-4 text-sm font-medium leading-7 text-slate-600">{localContext}</p>
            <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm font-semibold leading-6 text-slate-700">{copy.access}</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={getWhatsAppLink({ service: serviceLabel, location: place.name, lang: locale })} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#128C7E]"><MessageCircle className="h-4 w-4" />{copy.cta}</a>
              <Link href={locationServicePath(kind, placeSlug, broadServiceSlug, locale)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#075985] hover:border-sky-300">{broadServiceLabel}<ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-3xl bg-[#075985] p-6 text-white shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-sky-200">{copy.priceHeading}</p>
              <p className="mt-3 text-3xl font-extrabold">{price}</p>
              <p className="mt-3 text-sm font-medium leading-6 text-slate-200">{copy.disclaimer[intentSlug]}</p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#075985]">{copy.priceHeading} — {place.name}</h2>
              {intentSlug === "cctv-installation" ? (
                <div className="mt-5 rounded-2xl bg-slate-50 p-5">
                  <p className="font-bold text-slate-800">{CCTV_PAGES["ip-cctv"][locale].overview}</p>
                  <ul className="mt-4 space-y-2 text-sm font-semibold leading-6 text-slate-700">
                    {CCTV_PAGES["ip-cctv"][locale].included.map((item) => <li key={item}>✓ {item}</li>)}
                  </ul>
                  <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">{copy.disclaimer[intentSlug]}</p>
                  <Link href={locationServicePath(kind, placeSlug, "cctv", locale)} className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-sky-700 hover:underline">{broadServiceLabel}<ArrowRight className="h-4 w-4" /></Link>
                </div>
              ) : (
                <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-100">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="bg-slate-50 text-slate-700"><tr><th className="p-3">{copy.priceBasis}</th><th className="p-3">{locale === "ms" ? "Harga" : locale === "zh" ? "价格" : "Price"}</th><th className="p-3">{locale === "ms" ? "Unit" : locale === "zh" ? "计费单位" : "Unit"}</th></tr></thead>
                    <tbody>{rows.map((row) => <tr key={row.label} className="border-t border-slate-100"><th className="p-3 font-semibold text-slate-700">{row.label}</th><td className="p-3 font-extrabold text-sky-700">{row.price}</td><td className="p-3 text-slate-600">{row.basis}</td></tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#075985]">{copy.landmarks}</h2>
              <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">{copy.intro[intentSlug](place.name, marks)}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">{marks.map((mark) => <li key={mark} className="rounded-xl bg-slate-50 p-3 text-sm font-bold text-slate-700">{mark}</li>)}</ul>
            </section>

            <section className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#075985]">{locale === "ms" ? "Soalan lazim" : locale === "zh" ? "常见问题" : "Frequently asked questions"}</h2>
              <div className="mt-5 space-y-4">{faqs.map((faq) => <article key={faq.q} className="rounded-2xl bg-slate-50 p-4"><h3 className="font-extrabold text-[#075985]">{faq.q}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.a}</p></article>)}</div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-[#075985]">{copy.more}</h2>
              <ul className="mt-4 space-y-3">{relatedIntents.map((slug) => <li key={slug}><Link href={locationIntentPath(kind, placeSlug, slug, locale)} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-sky-700"><span>{SERVICE_LABELS[slug][locale]}</span><ArrowRight className="h-4 w-4 shrink-0" /></Link></li>)}</ul>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-semibold leading-5 text-slate-500">{copy.coverage}. {copy.access}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
