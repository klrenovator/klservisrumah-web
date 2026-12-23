"use client";

import { useLang } from "@/context/lang-context";
import {
  AIRCON_BULK_CASSETTE,
  AIRCON_BULK_WALL,
  AIRCON_PRICE_GROUPS,
  AIRCON_PRICE_ROWS,
  airconPriceLabel,
  type AirconServiceKey,
  type AirconUnit,
} from "@/config/aircon-pricing";

const GROUP_LABELS: Record<string, { ms: string; zh: string }> = {
  servicing: { ms: "Servis biasa", zh: "常规保养" },
  "chemical-wash": { ms: "Cucian kimia", zh: "化学清洗" },
  "chemical-overhaul": { ms: "Overhaul kimia", zh: "化学大修" },
  installation: { ms: "Pemasangan baharu", zh: "新机安装" },
  dismantling: { ms: "Pembongkaran", zh: "拆机" },
  relocation: { ms: "Pindahan", zh: "搬迁" },
  diagnosis: { ms: "Pengesanan kebocoran & diagnosis", zh: "检漏与故障诊断" },
  gas: { ms: "Top-up gas", zh: "加雪种" },
  "leak-repair": { ms: "Pembaikan kebocoran", zh: "漏点维修" },
  parts: { ms: "Alat ganti & pembaikan", zh: "零件与维修" },
  pcb: { ms: "Pembaikan & penggantian PCB", zh: "PCB维修与更换" },
  compressor: { ms: "Pemampat", zh: "压缩机" },
  materials: { ms: "Bahan tambahan", zh: "额外材料" },
  "maintenance-plan": { ms: "Pelan penyelenggaraan tahunan", zh: "年度保养配套" },
};

const copy = {
  en: {
    title: "Aircon prices from the approved rate card",
    intro: "Prices are in RM. Unit-service prices are per unit for one visit unless the table says otherwise. Use the listed equipment and HP band; unlisted scopes require a written quotation.",
    service: "Service / item", equipment: "Aircon type", capacity: "HP / specification", price: "Published price", basis: "Basis / unit",
    bulk: "Published bulk servicing rates", wall: "Wall-mounted", cassette: "Ceiling cassette", normal: "Normal service", wash: "Chemical wash", units: "Unit count", discount: "Discount",
    standard: "Installation scope to confirm",
    installScopeNote: "The approved sheet lists fixed installation rates and separate material rates, but does not specify included quantities or whether equipment supply is included. Confirm the exact scope and any materials in writing; no standard allowance has been assumed.", note: "No window-unit service or price is published. Ducted, VRF and central systems need a site assessment and written quote. Inverter status does not alter the published capacity-band rate.",
    quote: "Written quote after site check",
    tiersWall: ["1–4", "5–9 (5%)", "10–19 (10%)", "20–49 (15%)", "50–99 (20%)", "100+ (25%, written quote)"], relocation: "Relocation total = dismantling + RM 50 transport + new installation. Reinstallation at the same address is dismantling + installation, without transport.",
    noInstallBulk: "The approved sheet does not publish a bulk-installation discount. Request a written quote; no percentage is assumed.",
  },
  ms: {
    title: "Harga aircond daripada senarai kadar diluluskan",
    intro: "Harga dalam RM. Harga servis unit adalah bagi satu unit dan satu lawatan melainkan dinyatakan sebaliknya. Pilih jenis unit dan jalur HP yang disenaraikan; skop lain memerlukan sebut harga bertulis.",
    service: "Servis / item", equipment: "Jenis aircond", capacity: "HP / spesifikasi", price: "Harga diterbitkan", basis: "Asas / unit",
    bulk: "Harga servis pukal diterbitkan", wall: "Unit dinding", cassette: "Kaset siling", normal: "Servis biasa", wash: "Cucian kimia", units: "Bilangan unit", discount: "Diskaun",
    standard: "Skop pemasangan untuk disahkan",
    installScopeNote: "Senarai harga diluluskan menerbitkan kadar pemasangan tetap dan kadar bahan berasingan, tetapi tidak menyatakan kuantiti yang termasuk atau sama ada unit dibekalkan. Sahkan skop serta bahan secara bertulis; tiada elaun standard diandaikan.", note: "Tiada servis atau harga unit tingkap diterbitkan. Sistem berduct, VRF dan pusat memerlukan penilaian tapak dan sebut harga bertulis. Status inverter tidak mengubah kadar jalur kapasiti.",
    quote: "Sebut harga bertulis selepas pemeriksaan tapak",
    tiersWall: ["1–4", "5–9 (5%)", "10–19 (10%)", "20–49 (15%)", "50–99 (20%)", "100+ (25%, sebut harga bertulis)"], relocation: "Jumlah pindahan = pembongkaran + pengangkutan RM 50 + pemasangan baharu. Pasang semula di alamat sama ialah pembongkaran + pemasangan tanpa pengangkutan.",
    noInstallBulk: "Senarai harga diluluskan tidak menerbitkan diskaun pemasangan pukal. Minta sebut harga bertulis; tiada peratusan diandaikan.",
  },
  zh: {
    title: "依据获批价格表的空调价格",
    intro: "金额均为RM。除非另有说明，设备服务价格按每台、每次上门计算。请按列出的设备类型与匹数档查看；未列项目需书面报价。",
    service: "服务 / 项目", equipment: "空调类型", capacity: "匹数 / 规格", price: "公开价格", basis: "计费单位",
    bulk: "公开的批量保养价格", wall: "壁挂机", cassette: "天花卡式机", normal: "常规保养", wash: "化学清洗", units: "设备数量", discount: "折扣",
    standard: "需书面确认安装范围",
    installScopeNote: "获批价格表列有固定安装价格及单独的材料价格，但未说明包含数量或是否供应主机。请书面确认具体范围与材料；本页不假设标准包含量。",
 note: "不提供窗式机服务，也没有公开价格。风管、VRF与中央系统需现场评估及书面报价。价格表不按变频状态区分容量档价格。",
    quote: "现场评估后提供书面报价",
    tiersWall: ["1–4", "5–9（5%）", "10–19（10%）", "20–49（15%）", "50–99（20%）", "100+（25%，书面报价）"], relocation: "搬迁总价 = 拆机 + RM 50运输 + 新安装。同一地址重装 = 拆机 + 安装，不含运输。",
    noInstallBulk: "获批价格表没有公布批量安装折扣。请索取书面报价；不自行假设折扣比例。",
  },
} as const;

function money(amount: number) {
  return `RM ${amount.toLocaleString("en-MY")}`;
}

function BulkTable({ locale, unit }: { locale: "en" | "ms" | "zh"; unit: "wall" | "cassette" }) {
  const t = copy[locale];
  const rates = unit === "wall" ? AIRCON_BULK_WALL : AIRCON_BULK_CASSETTE;
  const [bands, tiers, discounts, normal, wash] = [rates.bands, rates.tiers, rates.discounts, rates.normal, rates.wash] as const;
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[760px] text-sm">
        <thead className="bg-slate-50 text-left text-slate-700">
          <tr><th className="p-3">{t.capacity}</th><th className="p-3">{t.service}</th>{(unit === "wall" ? t.tiersWall : tiers.map((tier, i) => `${tier} (${discounts[i]}%)`)).map((tier) => <th key={tier} className="p-3">{tier}</th>)}</tr>
        </thead>
        <tbody>
          {bands.map((band, i) => ( [
            <tr key={`${band}-normal`} className="border-t border-slate-100">
              <th className="p-3 text-left font-semibold">{band}</th><td className="p-3">{t.normal}</td>
              {normal[i].map((price, j) => <td key={j} className="p-3">{money(price)}{j === tiers.length - 1 ? ` · ${t.quote}` : ""}</td>)}
            </tr>,
            <tr key={`${band}-wash`} className="border-t border-slate-100">
              <th className="p-3 text-left font-semibold">{band}</th><td className="p-3">{t.wash}</td>
              {wash[i].map((price, j) => <td key={j} className="p-3">{money(price)}{j === tiers.length - 1 ? ` · ${t.quote}` : ""}</td>)}
            </tr>
          ] ))}
        </tbody>
      </table>
    </div>
  );
}

const SUBSERVICE_GROUPS: Record<string, AirconServiceKey[]> = {
  "basic-servicing": ["servicing"],
  "chemical-wash": ["chemical-wash"],
  "chemical-overhaul": ["chemical-overhaul"],
  "gas-top-up-leak-detection": ["gas", "diagnosis", "leak-repair"],
  "aircon-repair": ["diagnosis", "parts", "pcb", "compressor", "leak-repair"],
  "new-installation": ["installation", "materials"],
  "ceiling-cassette-services": ["servicing", "chemical-wash", "chemical-overhaul", "installation", "dismantling", "relocation"],
  "dismantling-reinstallation-relocation": ["dismantling", "relocation", "installation"],
  "annual-maintenance-plans": ["maintenance-plan"],
};

export function AirconPricingCatalog({
  subservice,
  all = false,
  locale: localeOverride,
}: {
  subservice?: string;
  all?: boolean;
  locale?: "en" | "ms" | "zh";
}) {
  const { lang } = useLang();
  const locale = localeOverride ?? (lang === "ms" || lang === "zh" ? lang : "en");
  const t = copy[locale];
  const selected = subservice ? SUBSERVICE_GROUPS[subservice] : undefined;
  const keys = all || !selected ? AIRCON_PRICE_GROUPS.map((g) => g.key) : selected;
  const allowed = new Set(keys);
  const title = locale === "ms" ? "Harga rasmi yang diluluskan" : locale === "zh" ? "获批的公开价格" : "Approved published prices";

  return (
    <section id="aircon-prices" className="section-tight bg-white" aria-labelledby="aircon-prices-title">
      <div className="container-default">
        <div className="max-w-3xl">
          <span className="eyebrow">{title}</span>
          <h2 id="aircon-prices-title" className="mt-3 text-2xl font-extrabold tracking-tight text-[#075985] sm:text-3xl">{t.title}</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{t.intro}</p>
        </div>
        <div className="mt-7 space-y-3">
          {AIRCON_PRICE_GROUPS.filter((group) => allowed.has(group.key)).map((group) => {
            const rows = AIRCON_PRICE_ROWS.filter((row) => row.service === group.key);
            if (!rows.length) return null;
            const localizedLabel = locale === "en" ? group.label : GROUP_LABELS[group.key]?.[locale] ?? group.label;
            return (
              <details key={group.key} open={all || (selected?.length === 1 && selected[0] === group.key)} className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <summary className="cursor-pointer list-none font-extrabold text-[#075985] marker:hidden">
                  <span>{localizedLabel}</span><span className="ml-2 text-xs font-semibold text-slate-500">({rows.length})</span>
                </summary>
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[650px] text-sm">
                    <thead className="bg-slate-50 text-left text-slate-700"><tr>
                      <th className="p-3">{t.service}</th><th className="p-3">{t.equipment}</th><th className="p-3">{t.capacity}</th><th className="p-3">{t.price}</th><th className="p-3">{t.basis}</th>
                    </tr></thead>
                    <tbody>{rows.map((row) => <tr key={row.id} className="border-t border-slate-100">
                      <td className="p-3 font-medium">{row.serviceLabel}</td><td className="p-3">{row.unitLabel}</td><td className="p-3">{row.capacity ?? (row.unit === "job" || row.unit === "material" || row.unit === "annual" ? row.unitLabel : "—")}</td><td className="p-3 font-bold text-[#075985]">{airconPriceLabel(row, locale)}</td><td className="p-3">{row.chargeUnit}</td>
                    </tr>)}</tbody>
                  </table>
                </div>
                {group.key === "relocation" && <p className="mt-3 text-sm text-slate-600">{t.relocation}</p>}
                {group.key === "installation" && <>
                  <h3 className="mt-5 font-bold text-[#075985]">{t.standard}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.installScopeNote}</p>
                  <p className="mt-3 text-sm text-slate-600">{t.noInstallBulk}</p>
                </>}
                {group.key === "servicing" || group.key === "chemical-wash" ? <div className="mt-5">
                  <h3 className="font-bold text-[#075985]">{t.bulk} — {t.wall}</h3><BulkTable locale={locale} unit="wall" />
                  <h3 className="mt-5 font-bold text-[#075985]">{t.bulk} — {t.cassette}</h3><BulkTable locale={locale} unit="cassette" />
                </div> : null}
              </details>
            );
          })}
        </div>
        <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">{t.note}</p>
      </div>
    </section>
  );
}
