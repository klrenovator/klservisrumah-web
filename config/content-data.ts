import { RATE_YEAR_LABEL } from "@/config/rate-year";
import { servicesData } from "@/config/services-data";
import { commercialCopy, residentialCopy, type PodCopy } from "@/config/content-pod-copy";
import {
  brandCopy,
  airconBrandCopy,
  comparisonCopy,
  guideCopy,
  maintenanceCopy,
  seasonalCopy,
  topCopy,
  type Batch2PodCopy,
} from "@/config/content-pod-copy-batch2";

export type GenericContentPage = {
  slug: string;
  title: string;
  category: string;
  intro: string;
  bullets: string[];
  faqs: { q: string; a: string }[];
  relatedServiceSlug?: keyof typeof servicesData;
  /**
   * The English noun phrase substituted into the four generic FAQ templates
   * (see `faq()` below). Recording it lets the MS/ZH resolver rebuild those
   * same four questions natively instead of shipping them English-only.
   */
  faqTopic?: string;
  /**
   * Set when `bullets` / `faqs` are derived from `servicesData` rather than
   * hand-authored, so the client resolver can pull the already-translated
   * MS/ZH service copy instead of needing its own dictionary entry.
   *   • "tagline" → answer pages (tagline + startPrice + warranty + date)
   *   • "process" → process pages (the numbered process step titles)
   */
  serviceDerived?: "tagline" | "process";
  i18n?: {
    ms?: Partial<Pick<GenericContentPage, "title" | "intro" | "category">>;
    zh?: Partial<Pick<GenericContentPage, "title" | "intro" | "category">>;
  };
  /**
   * P2-C3: when a page belongs to an audience with its own guidance (the
   * commercial pods were telling office managers about "Malaysian homes …
   * condo management rules"), the family's authored paragraphs override the
   * shared `content.guidanceIntro` / `content.guidanceSafeApproach` messages.
   * Absent → the default (residential-flavoured) guidance renders as before.
   */
  guidance?: { intro: string; safe: string };
};

const faq = (topic: string) => [
  { q: `Is ${topic} relevant for KL and Selangor homes?`, a: `Yes. The recommendations are written for Klang Valley property types, tropical humidity, condo rules, and common Malaysian construction materials.` },
  { q: `How should I budget for ${topic}?`, a: `Use the guide as a planning range only, then confirm a fixed-price itemised quote after photos or an onsite inspection.` },
  { q: `Can KL Servis Rumah help with ${topic}?`, a: `Yes. Share your property type, area, photos, and preferred timing on WhatsApp so we can advise the suitable scope.` },
  { q: `Will the price be confirmed before work starts?`, a: `Yes. We confirm honest upfront pricing before work begins and only proceed after approval.` }
];

const AIRCON_INSTALLATION_CLUSTER_I18N: Record<string, NonNullable<GenericContentPage["i18n"]>> = {
  "1hp-aircon-installation-kl": {
    ms: { title: "Pemasangan Aircond 1 HP", intro: "Panduan memilih jalur pemasangan unit dinding berdasarkan kapasiti pada plat nama dan mengesahkan bekalan unit, bahan serta skop kerja secara bertulis.", category: "Panduan Perkhidmatan" },
    zh: { title: "1 HP 空调安装", intro: "根据设备铭牌容量选择壁挂机安装费率，并以书面确认设备供应、材料和施工范围。", category: "服务指南" },
  },
  "1-5hp-aircon-installation-kl": {
    ms: { title: "Pemasangan Aircond 1.5 HP", intro: "Semak bahawa kapasiti 1.5 HP pada plat nama sepadan dengan jalur dinding 1.0–1.5 HP yang diterbitkan. Sahkan bahan dan skop pemasangan secara bertulis.", category: "Panduan Perkhidmatan" },
    zh: { title: "1.5 HP 空调安装", intro: "确认铭牌上的 1.5 HP 对应公开的壁挂机 1.0–1.5 HP 档，并书面确认材料和安装范围。", category: "服务指南" },
  },
  "2hp-aircon-installation-kl": {
    ms: { title: "Pemasangan Aircond 2 HP", intro: "Padankan unit dinding 2 HP dengan jalur pemasangan 2.0–2.5 HP dalam senarai harga. Minta pengesahan bertulis bagi bekalan unit, bahan dan skop kerja.", category: "Panduan Perkhidmatan" },
    zh: { title: "2 HP 空调安装", intro: "将 2 HP 壁挂机对应到价格表中的 2.0–2.5 HP 安装档，并书面确认设备供应、材料和施工范围。", category: "服务指南" },
  },
  "ceiling-cassette-installation-kl": {
    ms: { title: "Pemasangan Aircond Kaset Siling", intro: "Semak lima jalur kapasiti kaset yang diterbitkan dan padankan dengan plat nama unit. Bekalan unit serta kuantiti bahan standard tidak dinyatakan; sahkan skop bertulis.", category: "Panduan Perkhidmatan" },
    zh: { title: "天花板卡式空调安装", intro: "核对价格表列出的五个卡式机容量档，并匹配设备铭牌。设备是否供应及标准材料数量未注明，请书面确认施工范围。", category: "服务指南" },
  },
  "commercial-aircon-installation-kl": {
    ms: { title: "Pemasangan Aircond Komersial di KL", intro: "Panduan memadankan jalur pemasangan unit dinding dan kaset yang disenaraikan untuk premis komersial. Sistem yang tiada kadar tetap memerlukan penilaian dan sebut harga bertulis.", category: "Panduan Perkhidmatan" },
    zh: { title: "吉隆坡商用空调安装", intro: "为商业项目匹配价格表中列出的壁挂机与卡式机安装档。未列系统须经现场评估并取得书面报价。", category: "服务指南" },
  },
};

export const clusterPages: GenericContentPage[] = [
  ["painting", "interior-painting-kl", "Interior Painting in KL", "A complete hub for interior wall painting, preparation, primer, washable paint, colour selection, and room-by-room scheduling.", ["Wall inspection and crack patching", "Low-odor washable paint choices", "Furniture masking and cleanup", "Room sequencing for occupied homes"]],
  ["painting", "exterior-painting-kl", "Exterior Painting in KL", "A practical guide to exterior coating systems that survive Klang Valley UV exposure, rain, algae, and hairline masonry cracks.", ["Pressure washing", "Anti-alkali sealer", "Weatherproof topcoats", "High-wall safety planning"]],
  ["painting", "commercial-painting-kl", "Commercial Painting in KL", "Guidance for office, shoplot, and retail painting with after-hours scheduling, odor control, and handover deadlines.", ["Weekend scheduling", "Brand colour matching", "Low-disruption workflow", "Floor and fixture protection"]],
  ["plumbing", "leak-repair-kl", "Leak Repair in KL", "A local guide to visible and hidden pipe leaks, leak detection, pipe replacement, and pressure testing before handover.", ["Acoustic and visual checks", "Main valve isolation", "SIRIM-grade fittings", "Pressure testing"]],
  ["plumbing", "installation-kl", "Plumbing Installation in KL", "A homeowner guide for taps, sinks, toilet bowls, water heaters, pumps, and fixture replacement in Malaysian homes.", ["Fixture compatibility", "Valve replacement", "Water heater planning", "Clean silicone and sealing"]],
  ["plumbing", "emergency-plumbing-kl", "Emergency Plumbing in KL", "A fast-response guide for burst pipes, major leaks, blocked toilets, and urgent water shut-off actions.", ["Main valve checklist", "Flood reduction", "Priority dispatch", "Permanent repair options"]],
  ["ceiling", "ceiling-installation-kl", "Ceiling Installation in KL", "A practical ceiling installation hub covering gypsum boards, GI frames, L-boxes, downlight openings, and skim finishing.", ["Laser-level framing", "Moisture-resistant boards", "Joint tape and skim coat", "Downlight coordination"]],
  ["ceiling", "repair-kl", "Ceiling Repair in KL", "A guide to cracked, stained, sagging, or water-damaged ceilings and when to replace boards instead of patching only.", ["Leak-source checks", "Board replacement", "Mold-safe removal", "Seamless repainting"]],
  ["ceiling", "partition-kl", "Gypsum Partition Services KL & Selangor", "Gypsum partitions for homes and offices across KL & Selangor, with metal framing, soundproofing, board options and smooth skim finishing. Request a quote.", ["Metal tracks", "Rockwool insulation", "Door opening prep", "Smooth skim finish"]],
  ["waterproofing", "bathroom-kl", "Bathroom Waterproofing in KL", "A focused hub for bathroom leaks, no-hack sealing, PU grouting, full membrane replacement, and water ponding tests.", ["Leak diagnosis", "PU injection", "No-hack coating", "Full hacking membrane"]],
  ["waterproofing", "roof-kl", "Roof Waterproofing in KL", "A roof and concrete slab guide covering membranes, crack routing, ponding, UV exposure, and rainy-season leak prevention.", ["Torch-on membrane", "Acrylic coating", "Crack repair", "Drainage checks"]],
  ["waterproofing", "pu-grouting-kl", "PU Grouting in KL", "An in-depth hub on polyurethane injection for active concrete cracks and inter-floor leaks without unnecessary tile hacking.", ["Injection packers", "High-pressure pump", "Flexible PU foam", "Leak verification"]],
  ["handyman", "tv-mounting-kl", "TV Mounting in KL", "A safety-first guide to mounting TVs on brick, concrete, and gypsum walls with the correct anchor system.", ["Wall type identification", "Stud scanning", "Bracket choice", "Weight testing"]],
  ["handyman", "furniture-assembly-kl", "Furniture Assembly in KL", "A flat-pack assembly hub covering wardrobes, beds, desks, shelving, safety anchoring, and adjustment.", ["Part sorting", "Level assembly", "Wall anchoring", "Drawer and hinge tuning"]],
  ["aircon", "1hp-aircon-installation-kl", "1 HP Aircon Installation", "A guide to matching a wall-mounted installation capacity band to the unit nameplate and confirming equipment supply, materials and written scope.", ["Published wall-unit capacity bands", "Equipment supply to be confirmed", "Materials listed separately", "Written scope before installation"]],
  ["aircon", "1-5hp-aircon-installation-kl", "1.5 HP Aircon Installation", "A practical guide to checking the published wall-mounted capacity band for a 1.5 HP nameplate and confirming installation scope in writing.", ["Check the nameplate capacity", "Published wall-unit bands", "No assumed material allowance", "Written scope before installation"]],
  ["aircon", "2hp-aircon-installation-kl", "2 HP Aircon Installation", "Guidance for matching a 2 HP wall-mounted unit to the published 2.0–2.5 HP installation band and confirming materials and scope.", ["2.0–2.5 HP published band", "Check the unit nameplate", "Materials listed separately", "Confirm scope in writing"]],
  ["aircon", "ceiling-cassette-installation-kl", "Ceiling Cassette Installation", "A guide to checking published ceiling-cassette capacity bands and confirming equipment supply, materials and installation scope.", ["Five published cassette bands", "Capacity-based fixed rates", "No unit-supply assumption", "Written scope confirmation"]],
  ["aircon", "commercial-aircon-installation-kl", "Commercial Aircon Installation in KL", "A guide to matching listed wall-mounted and cassette installation bands for commercial jobs and confirming unlisted system scopes through written quotation.", ["Published wall and cassette bands", "Capacity-based installation rates", "Unlisted systems need a quote", "Confirm site scope in writing"]]
].map(([serviceSlug, slug, title, intro, bullets]) => ({ slug: slug as string, title: title as string, category: "Service Cluster", intro: intro as string, bullets: bullets as string[], faqs: faq(title as string), faqTopic: title as string, relatedServiceSlug: serviceSlug as keyof typeof servicesData, ...(AIRCON_INSTALLATION_CLUSTER_I18N[slug as string] ? { i18n: AIRCON_INSTALLATION_CLUSTER_I18N[slug as string] } : {}) }));

export const guidePages: GenericContentPage[] = [
  ["how-to-choose-house-painter-kl", "How to Choose a House Painter in KL", "Painting"],
  ["how-to-choose-plumber-kl", "How to Choose a Plumber in KL", "Plumbing"],
  ["how-to-choose-waterproofing-contractor-kl", "How to Choose a Waterproofing Contractor in KL", "Waterproofing"],
  ["how-to-choose-ceiling-contractor-kl", "How to Choose a Ceiling Contractor in KL", "Ceiling"],
  ["how-to-choose-handyman-kl", "How to Choose a Handyman in KL", "Handyman"],
  ["paint-brand-comparison-nippon-vs-dulux-vs-jotun", "Paint Brand Comparison: Nippon vs Dulux vs Jotun", "Painting"],
  ["waterproofing-method-comparison-pu-vs-membrane", "Waterproofing Method Comparison: PU vs Membrane", "Waterproofing"],
  ["ceiling-material-comparison-plaster-vs-gypsum", "Ceiling Material Comparison: Plaster vs Gypsum", "Ceiling"],
  ["plumbing-pipe-comparison-pvc-vs-copper-vs-ppr", "Plumbing Pipe Comparison: PVC vs Copper vs PPR", "Plumbing"],
  ["tv-mount-types-comparison-fixed-vs-tilt-vs-full-motion", "TV Mount Types: Fixed vs Tilt vs Full-Motion", "Handyman"]
].map(([slug, title, category]) => applyBatch2Copy({ slug, title, category, intro: `${title} explains practical decision criteria, pricing signals, material quality checks, warranty questions, and red flags for Malaysian homeowners.`, bullets: ["Check proven scope and material details", "Ask for an itemised, fixed-price quote", "Confirm warranty scope in writing", "Avoid vague quotes and pressure tactics"], faqs: faq(title), faqTopic: title }, guideCopy[slug]));

export const comparisonPages: GenericContentPage[] = [
  ["pu-grouting-vs-tile-hacking", "PU Grouting vs Tile Hacking"],
  ["plaster-ceiling-vs-gypsum-ceiling", "Plaster Ceiling vs Gypsum Ceiling"],
  ["nippon-paint-vs-dulux-paint", "Nippon Paint vs Dulux Paint"],
  ["acrylic-vs-cementitious-waterproofing", "Acrylic vs Cementitious Waterproofing"],
  ["pvc-pipes-vs-copper-pipes", "PVC Pipes vs Copper Pipes"],
  ["pvc-vs-molly-bolt-anchors", "PVC Plugs vs Molly Bolt Anchors"],
  ["interior-paint-finishes-matte-vs-satin-vs-gloss", "Interior Paint Finishes: Matte vs Satin vs Gloss"],
  ["wall-putty-vs-plaster-smoothening", "Wall Putty vs Plaster Smoothening"],
  ["partition-materials-gypsum-vs-bricks-vs-glass", "Partition Materials: Gypsum vs Bricks vs Glass"],
  ["diy-painting-vs-professional-painting", "DIY Painting vs Professional Painting"],
  ["cheap-handyman-vs-insured-contractor", "Cheap Handyman vs Insured Contractor"],
  ["pu-injection-vs-surface-waterproofing", "PU Injection vs Surface Waterproofing"],
  ["fixed-quote-vs-hourly-handyman", "Fixed Quote vs Hourly Handyman"],
  ["drywall-partition-vs-glass-partition", "Drywall Partition vs Glass Partition"],
  ["roof-coating-vs-torch-on-membrane", "Roof Coating vs Torch-On Membrane"],
  ["chemical-wash-vs-chemical-overhaul", "Chemical Wash vs Chemical Overhaul"],
  ["inverter-vs-non-inverter-aircon", "Inverter vs Non-Inverter Aircon"],
  ["wall-mounted-vs-ceiling-cassette-aircon", "Wall-Mounted vs Ceiling Cassette Aircon"]
].map(([slug, title]) => applyBatch2Copy({ slug, title, category: "Comparison", intro: `${title} compares use cases, cost ranges, durability, disruption level, and suitability for KL and Selangor properties.`, bullets: ["Best-use scenarios", "Cost and disruption comparison", "Durability considerations", "When to call a professional"], faqs: faq(title), faqTopic: title }, comparisonCopy[slug]));

export const maintenancePages: GenericContentPage[] = [
  "painting-maintenance-schedule",
  "plumbing-annual-checklist",
  "ceiling-maintenance-tips",
  "waterproofing-recheck-schedule",
  "home-handyman-monthly-checklist",
  "rainy-season-home-prep",
  "post-renovation-cleanup-checklist",
  "condo-maintenance-checklist",
  "landed-house-maintenance-calendar",
  "rental-property-turnover-checklist"
].map((slug) => {
  const title = slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  return applyBatch2Copy({
    slug,
    title,
    category: "Maintenance Guide",
    intro: `${title} provides a practical checklist for Malaysian homes, with tasks grouped by urgency, frequency, rainy-season needs and when professional help is safer.`,
    bullets: ["Monthly checks", "Quarterly prevention", "Rainy-season readiness", "When to book inspection"],
    faqs: faq(slug.replace(/-/g, " ")),
    faqTopic: slug.replace(/-/g, " ")
  }, maintenanceCopy[slug]);
});

export const seasonalPages: GenericContentPage[] = [
  "home-prep-rainy-season-kl",
  "painting-dry-season-tips",
  "waterproofing-pre-monsoon-checklist",
  "chinese-new-year-home-repaint-guide",
  "raya-home-makeover-checklist",
  "year-end-renovation-planning",
  "hari-raya-painting-promo",
  "monsoon-leak-emergency-guide"
].map((slug) => {
  const title = slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
  return applyBatch2Copy({
    slug,
    title,
    category: "Seasonal",
    intro: `${title} offers season-aware planning for KL and Selangor homes, with practical timing around Malaysian weather, holidays and busy service periods.`,
    bullets: ["Book early before peak weeks", "Prioritize leaks before repainting", "Protect furniture and flooring", "Confirm work hours with building management"],
    faqs: faq(slug.replace(/-/g, " ")),
    faqTopic: slug.replace(/-/g, " ")
  }, seasonalCopy[slug]);
});

// P2-C3: per-service authored bodies (config/content-pod-copy.ts) replace the
// old shared commercial template — wrong-audience FAQ questions ("…relevant for
// KL and Selangor homes?") and one bullet set for all 29 pages. The generic
// fallback only remains as a safety net for future services; validate-content-
// pods.ts fails prebuild until every service carries authored copy, so the net
// is never actually relied on.
const POD_GUIDANCE = {
  commercial: {
    intro:
      "Commercial fit-out work succeeds or fails on logistics: access windows, lift and loading-bay bookings, JMB or management approvals, after-hours scheduling and a clean handover before trading resumes. Plan the trade around the tenancy, not the other way around.",
    safe:
      "Before approving any commercial quotation, confirm the scope, working hours, material schedules, insurance cover and disruption plan in writing — and keep a signed record for your landlord or building management. KL Servis Rumah prices commercial jobs on documented scope with a fixed, itemised quote before work starts."
  },
  residential: {
    intro:
      "In an occupied home the same job is judged differently: furniture and floor protection, dust control, kid- and pet-safe material choices, and a tidy close at the end of every day decide whether the works are survivable. Condo and high-rise living adds management hours and access rules on top.",
    safe:
      "Before booking any in-home trade, confirm protection arrangements, working hours and warranty terms in writing, and check what materials are included versus supplied. KL Servis Rumah quotes residential jobs with a fixed, itemised price confirmed in writing before the team arrives."
  }
};

function podEntry(
  service: (typeof servicesData)[keyof typeof servicesData],
  family: "commercial" | "residential",
  copy: PodCopy | undefined,
  fallbackIntro: (title: string) => string
): GenericContentPage {
  return {
    slug: `${service.slug}-services-kl`,
    title: `${family === "commercial" ? "Commercial" : "Residential"} ${service.title} in KL`,
    category: family === "commercial" ? "Commercial" : "Residential",
    intro: copy?.intro ?? fallbackIntro(service.title),
    bullets: copy?.bullets ?? (family === "commercial"
      ? ["After-hours or weekend scheduling", "Clear scope documentation", "Material and safety planning", "Fast WhatsApp coordination"]
      : ["Furniture and floor protection", "Condo/JMB coordination", "Transparent fixed-price quotes", "Warranty-backed workmanship"]),
    faqs: copy?.faqs ?? faq(`${family} ${service.title}`),
    // faqTopic stays so the MS/ZH client view keeps regenerating its four
    // localized template FAQs (count-matched by the four authored FAQs above);
    // the EN page itself renders the authored set. Localized per-pod FAQ
    // answers are P3-12 territory.
    faqTopic: `${family} ${service.title}`,
    guidance: POD_GUIDANCE[family],
    relatedServiceSlug: service.slug as keyof typeof servicesData
  };
}

export const commercialPages: GenericContentPage[] = Object.values(servicesData).map((service) =>
  podEntry(
    service,
    "commercial",
    commercialCopy[service.slug],
    (title) => `Commercial ${title.toLowerCase()} focuses on offices, retail lots, showrooms, warehouses, and strata facilities that need tidy scheduling and minimal disruption.`
  )
);

export const residentialPages: GenericContentPage[] = Object.values(servicesData).map((service) =>
  podEntry(
    service,
    "residential",
    residentialCopy[service.slug],
    (title) => `Residential ${title.toLowerCase()} supports condos, apartments, terrace homes, semi-Ds, bungalows, and rental units across KL and Selangor.`
  )
);

/**
 * P2-C3 batch 2: apply authored copy (from content-pod-copy-batch2.ts) to a
 * generic content page, replacing the shared template. The `faqTopic` is kept
 * so the MS/ZH client resolver can regenerate 4 localized template FAQs that
 * count-match the 4 authored EN FAQs (trilingual parity).
 */
function applyBatch2Copy(
  page: GenericContentPage,
  copy: Batch2PodCopy | undefined
): GenericContentPage {
  if (!copy) return page;
  return {
    ...page,
    intro: copy.intro,
    bullets: copy.bullets,
    faqs: copy.faqs,
  };
}

export const brandPages: GenericContentPage[] = [
  ["nippon-paint-application-malaysia", "Nippon Paint Application Malaysia", "painting"],
  ["dulux-paint-application-malaysia", "Dulux Paint Application Malaysia", "painting"],
  ["jotun-paint-application-malaysia", "Jotun Paint Application Malaysia", "painting"],
  ["sirim-certified-pipes-malaysia", "SIRIM-Certified Pipes Malaysia", "plumbing"],
  ["grundfos-water-pump-installation", "Grundfos Water Pump Installation", "plumbing"],
  ["joven-water-heater-installation", "Joven Water Heater Installation", "plumbing"],
  ["rinnai-water-heater-installation", "Rinnai Water Heater Installation", "plumbing"],
  ["knauf-gypsum-board-installation", "Knauf Gypsum Board Installation", "ceiling"],
  ["boral-gypsum-board-installation", "Boral Gypsum Board Installation", "ceiling"],
  ["sika-waterproofing-application", "Sika Waterproofing Application", "waterproofing"],
  ["bostik-waterproofing-application", "Bostik Waterproofing Application", "waterproofing"],
  ["mapei-waterproofing-application", "Mapei Waterproofing Application", "waterproofing"]
].map(([slug, title, relatedServiceSlug]) => applyBatch2Copy({ slug, title, category: "Brand Guide", intro: `${title} explains when this brand or material category is suitable, how it should be applied, and what homeowners should check before approving a quote.`, bullets: ["Compatibility with the surface", "Correct preparation method", "Warranty and care considerations", "No claim of exclusive partnership unless documented"], faqs: faq(title), faqTopic: title, relatedServiceSlug: relatedServiceSlug as keyof typeof servicesData }, brandCopy[slug]));

// Aircon brand pages — 20 brands, same content model as klrenovator.com/brands/*.
// Each lists brand-specific service scope, the common faults we see on that
// brand, and the starting prices for each fix.
const airconBrands: [string, string][] = [
  ["daikin-aircon-service-malaysia", "Daikin Aircon Service Malaysia"],
  ["panasonic-aircon-service-malaysia", "Panasonic Aircon Service Malaysia"],
  ["mitsubishi-electric-aircon-service-malaysia", "Mitsubishi Electric Aircon Service Malaysia"],
  ["york-aircon-service-malaysia", "York Aircon Service Malaysia"],
  ["acson-aircon-service-malaysia", "Acson Aircon Service Malaysia"],
  ["carrier-aircon-service-malaysia", "Carrier Aircon Service Malaysia"],
  ["midea-aircon-service-malaysia", "Midea Aircon Service Malaysia"],
  ["haier-aircon-service-malaysia", "Haier Aircon Service Malaysia"],
  ["toshiba-aircon-service-malaysia", "Toshiba Aircon Service Malaysia"],
  ["hitachi-aircon-service-malaysia", "Hitachi Aircon Service Malaysia"],
  ["samsung-aircon-service-malaysia", "Samsung Aircon Service Malaysia"],
  ["lg-aircon-service-malaysia", "LG Aircon Service Malaysia"],
  ["sharp-aircon-service-malaysia", "Sharp Aircon Service Malaysia"],
  ["fujitsu-aircon-service-malaysia", "Fujitsu Aircon Service Malaysia"],
  ["gree-aircon-service-malaysia", "Gree Aircon Service Malaysia"],
  ["national-aircon-service-malaysia", "National Aircon Service Malaysia"],
  ["hisense-aircon-service-malaysia", "Hisense Aircon Service Malaysia"],
  ["aux-aircon-service-malaysia", "Aux Aircon Service Malaysia"],
  ["tcl-aircon-service-malaysia", "TCL Aircon Service Malaysia"],
  ["isonic-aircon-service-malaysia", "Isonic Aircon Service Malaysia"]
];
(brandPages as GenericContentPage[]).push(
  ...airconBrands.map(([slug, title]) => {
    const brand = title.replace(" Aircon Service Malaysia", "");
    const base: GenericContentPage = {
      slug,
      title,
      category: "Brand Guide",
      intro: `${title} explains the published aircon service categories for ${brand} equipment. Rates depend on the service, equipment type and approved HP band; diagnosis and repair scope are confirmed after assessment. Check the approved rate guide and confirm the full scope and charges in writing.`,
      bullets: [
        "Compatibility with the surface",
        "Correct preparation method",
        "Warranty and care considerations",
        "No claim of exclusive partnership unless documented"
      ],
      faqs: faq(title),
      faqTopic: title,
      relatedServiceSlug: "aircon" as keyof typeof servicesData
    };
    return applyBatch2Copy(base, airconBrandCopy[slug]);
  })
);

export const topPages: GenericContentPage[] = [
  ["best-house-painters-kl-2026", `How to Compare House Painters in KL (${RATE_YEAR_LABEL})`],
  ["best-plumbers-kl", "How to Compare Plumbers in KL"],
  ["best-ceiling-contractors-kl", "How to Compare Ceiling Contractors in KL"],
  ["best-waterproofing-contractors-kl", "How to Compare Waterproofing Contractors in KL"],
  ["best-handyman-kl", "How to Compare Handyman Services in KL"],
  ["best-paint-brands-malaysia-2026", `Paint Brands in Malaysia: ${RATE_YEAR_LABEL} Guide`],
  ["best-waterproofing-methods-malaysia", "Waterproofing Methods in Malaysia"],
  ["bathroom-waterproofing-options", "Bathroom Waterproofing Options"],
  ["ceiling-materials-malaysia", "Ceiling Materials in Malaysia"],
  ["handyman-services-every-homeowner-needs", "Useful Handyman Services for Homeowners"]
].map(([slug, title]) => applyBatch2Copy({
  slug,
  title,
  category: "Top Considerations",
  intro: `${title} explains practical criteria for comparing providers, methods, materials, workmanship terms and quote quality without presenting a fabricated ranking.`,
  bullets: ["Transparent pricing", "Workmanship warranty", "Material quality", "Clean site handover", "Relevant local experience"],
  faqs: faq(title),
  faqTopic: title
}, topCopy[slug]));

export const answerPages: GenericContentPage[] = Object.values(servicesData).map((service) => ({
  slug: `${service.slug}-ultimate-guide`,
  title: `${service.title} Ultimate Guide for KL & Selangor`,
  category: "AI Answer Guide",
  intro: service.slug === "cctv"
    ? "CCTV scope, equipment compatibility, pricing and installation terms should be confirmed in a written quotation before work begins."
    : `${service.title} in KL and Selangor should be priced fairly and openly, scoped clearly, performed by insured and background-verified tradesmen, and backed by written workmanship terms.`,
  bullets: [service.tagline, `Starting price: ${service.startPrice}`, `Warranty: ${service.warranty}`, "Last updated: 2026-07-24"],
  faqs: service.faqs,
  serviceDerived: "tagline",
  relatedServiceSlug: service.slug as keyof typeof servicesData
}));

export const processPages: GenericContentPage[] = Object.values(servicesData).map((service) => ({
  slug: `${service.slug === "waterproofing" ? "pu-grouting" : service.slug}-process-kl`,
  title: `${service.title} Process in KL`,
  category: "Process",
  intro: service.slug === "cctv"
    ? "A practical sequence for choosing a CCTV configuration, confirming compatibility and site scope, and reviewing the written quotation before installation."
    : `A step-by-step process page for ${service.title.toLowerCase()}, including preparation, execution, quality checks, and warranty handover.`,
  bullets: service.process.map((step) => `${step.step}: ${step.title}`),
  faqs: service.faqs,
  serviceDerived: "process",
  relatedServiceSlug: service.slug as keyof typeof servicesData
}));

export const allGenericPages = [
  ...clusterPages,
  ...guidePages,
  ...comparisonPages,
  ...maintenancePages,
  ...seasonalPages,
  ...commercialPages,
  ...residentialPages,
  ...brandPages,
  ...topPages,
  ...answerPages,
  ...processPages
];
