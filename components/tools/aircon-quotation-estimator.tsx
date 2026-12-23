"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Info, MessageCircle, Plus, Trash2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { AIRCON_PRICE_ROWS } from "@/config/aircon-pricing";
import { calculateAirconQuotation, type AirconMaterialKey, type AirconQuoteMode, type AirconQuoteType, type AirconServiceKind, type AirconQuoteUnit } from "@/config/aircon-quotation-pricing";
import type { Locale } from "@/lib/i18n";

type Props = { locale: Locale };
type Copy = {
  title: string; intro: string; progress: string[]; install: string; service: string; property: string; home: string; commercial: string;
  serviceKind: string; normal: string; chemical: string; overhaul: string; units: string; addUnit: string; unit: string; type: string;
  wall: string; cassette: string; floor: string; other: string; capacity: string; quantity: string; inverter: string; inverterYes: string;
  inverterNo: string; unsure: string; brand: string; brandHelp: string; replacing: string; replaceHelp: string; copper: string;
  extraRequirements: string; extraHelp: string; insulation: string; wire: string; drain: string; pvc: string; metal: string;
  copperCasing: string; concealment: string; bracket: string; heavyBracket: string; wallBracket: string; plugPoint: string; drainPump: string;
  rateLabel: string; perSet: string; perPoint: string; perJob: string;
  problems: string; issueOptions: string[]; otherDetails: string; summary: string; listedRates: string; dismantling: string; materials: string;
  labour: string; noSeparateLabour: string; bulkDiscount: string; estimate: string; scopeReview: string; customQuote: string; subtotalBeforeDiscount: string; additionalSubtotal: string; startingAt: string;
  installScopeNote: string; supplyUnknown: string; serviceInclude: string; excludedRepair: string; selectedAddons: string;
  contact: string; name: string; phone: string; location: string; required: string; invalidPhone: string; quoteCta: string;
  detailedQuote: string; noAppointment: string; estimateDisclaimer: string; emptyPrice: string; unitWord: string; perFt: string;
  stepsIntro: string; edit: string; installationRate: string; serviceRate: string; rm: string; optional: string; metres: string;
  estimateOnly: string; supportedOnly: string; noPriceDelta: string; added: string; remove: string; baseScope: string;
  howTo: string; included: string; excluded: string; quoteGreeting: string; propertyLabel: string; unitLabel: string; typeLabel: string; capacityLabel: string; quantityLabel: string; inverterLabel: string; brandLabel: string; replacementLabel: string; issueLabel: string; notesLabel: string; subtotalLabel: string; nameLabel: string; phoneLabel: string; locationLabel: string; detailQuoteLabel: string; faq: Array<{ q: string; a: string }>;
};

const COPY: Record<Locale, Copy> = {
  en: {
    title: "Get a clear Aircon estimate in minutes", intro: "Choose installation or servicing, configure each unit and review published rates and extra materials before requesting a written quotation. Unpriced or unverified scope is flagged for confirmation.",
    progress: ["Choose service", "Configure units", "Review & enquire"], install: "Installation", service: "Servicing & cleaning", property: "Property type", home: "Residential", commercial: "Commercial",
    serviceKind: "Service type", normal: "General servicing", chemical: "Chemical wash", overhaul: "Chemical overhaul", units: "Your aircon units", addUnit: "Add another unit configuration", unit: "Configuration", type: "Aircon type",
    wall: "Wall-mounted", cassette: "Ceiling cassette", floor: "Floor-standing", other: "Other / not sure", capacity: "Capacity (HP band)", quantity: "Number of units", inverter: "Inverter type", inverterYes: "Inverter", inverterNo: "Non-inverter", unsure: "Not sure", brand: "Brand (optional)", brandHelp: "Brand and inverter choice are recorded for the quote only; no price adjustment is published for them.", replacing: "Replacing existing units? Include listed dismantling rate", replaceHelp: "Removal is shown as a separate line using the published dismantling rate. Disposal is not specified.", copper: "Additional copper pipe required (total feet for this unit)",
    extraRequirements: "Additional installation materials / work", extraHelp: "Enter only quantities you already know are additional. These are published separate rates, not assumed standard allowances; included quantities are not stated in the rate card.", insulation: "Extra insulation (ft)", wire: "Extra electrical wire (ft)", drain: "Extra drain pipe (ft)", pvc: "Small PVC casing (ft)", metal: "Metal trunking (ft)", copperCasing: "Copper pipe casing (ft)", concealment: "Wall hacking / concealment (ft)", bracket: "Standard outdoor bracket (sets)", heavyBracket: "Heavy-duty outdoor bracket (sets)", wallBracket: "Wall mounting bracket (sets)", plugPoint: "Additional plug point (points)", drainPump: "Drain pump installation (jobs)", rateLabel: "Listed rate", perSet: "/ set", perPoint: "/ point", perJob: "/ job",
    problems: "What should the technician know? (optional)", issueOptions: ["Not cooling well", "Water leaking", "Unusual noise", "Not turning on", "Possible refrigerant issue", "Other / unsure"], otherDetails: "Notes (optional)", summary: "Live quotation summary", listedRates: "Published rate lines", dismantling: "Existing unit dismantling", materials: "Selected materials / additional work", labour: "Labour", noSeparateLabour: "The approved rate card does not split these service/installation rates into labour and equipment. No split is assumed.", bulkDiscount: "Published multi-unit discount", estimate: "Estimated total", scopeReview: "Scope confirmation needed", customQuote: "Detailed quotation required", subtotalBeforeDiscount: "Subtotal before discount", additionalSubtotal: "Additional materials / work (included above)", startingAt: "From", installScopeNote: "Installation amount is the published per-unit installation rate only. Unit supply and standard included material quantities are not specified; this is not a complete supply-and-install price.", supplyUnknown: "Equipment supply is not stated in the approved rate card.", serviceInclude: "Includes only the selected published service rate for each configured unit. Bulk rates are used only where listed.", excludedRepair: "Repair, diagnosis, refrigerant, parts, access work and disposal are not included. A selected symptom never adds repair or gas charges.", selectedAddons: "Selected additional items", contact: "Request a detailed quotation", name: "Your name", phone: "WhatsApp / phone number", location: "Service address / area", required: "Please complete this field to prepare your enquiry.", invalidPhone: "Enter a valid phone number.", quoteCta: "Request detailed quotation on WhatsApp", detailedQuote: "Send your configuration and contact details; the team will review the scope and reply with a written quotation.", noAppointment: "This enquiry does not book or confirm an appointment.", estimateDisclaimer: "Estimate only. Final amount depends on confirmed unit details, actual material quantities, access and site conditions. No appointment is confirmed.", emptyPrice: "No priced line selected yet.", unitWord: "unit(s)", perFt: "/ ft", stepsIntro: "Follow the three sections; your itemized amount updates as you change selections.", edit: "Edit selections", installationRate: "Installation rate", serviceRate: "Service rate", rm: "RM", optional: "Optional", metres: "ft", estimateOnly: "Known priced subtotal", supportedOnly: "Installation rates are published for wall-mounted and ceiling cassette units only. Other types need assessment.", noPriceDelta: "Price is unchanged by brand, inverter, or residential/commercial selection because no approved adjustment is listed.", added: "Added", remove: "Remove", baseScope: "Published service rates",
    howTo: "How this estimate works", included: "What this estimate includes", excluded: "Not included / subject to assessment", quoteGreeting: "Please prepare a detailed Aircon quotation.", propertyLabel: "Property", unitLabel: "Unit", typeLabel: "Type", capacityLabel: "Capacity", quantityLabel: "Quantity", inverterLabel: "Inverter", brandLabel: "Brand", replacementLabel: "Replacement", issueLabel: "Reported symptoms", notesLabel: "Notes", subtotalLabel: "Known priced subtotal", nameLabel: "Name", phoneLabel: "Phone", locationLabel: "Location", detailQuoteLabel: "Detailed quotation requested; please confirm the full scope and charges.", faq: [
      { q: "Is this a final quotation?", a: "No. It is an estimate based on published rate-card items. Installation materials, equipment supply and site-specific scope must be confirmed in a written quotation." },
      { q: "Are repairs included in the servicing estimate?", a: "No. Symptoms are captured as notes only. Diagnosis, refrigerant, parts and repair work are not added automatically and are quoted only after assessment." },
      { q: "Are bulk discounts available?", a: "The estimator applies only the listed wall-mounted and ceiling-cassette discounts for normal servicing and chemical wash. No installation or chemical-overhaul discount is assumed." },
    ]
  },
  ms: {
    title: "Anggaran Aircond Jelas, Siap Dalam Beberapa Minit", intro: "Pilih pemasangan atau servis, konfigurasikan setiap unit dan semak kadar serta bahan tambahan sebelum meminta sebut harga bertulis. Skop yang belum mempunyai kadar disahkan akan ditandakan untuk semakan.",
    progress: ["Pilih servis", "Konfigurasi unit", "Semak & tanya"], install: "Pemasangan", service: "Servis & pembersihan", property: "Jenis premis", home: "Kediaman", commercial: "Komersial",
    serviceKind: "Jenis servis", normal: "Servis biasa", chemical: "Cucian kimia", overhaul: "Overhaul kimia", units: "Unit aircond anda", addUnit: "Tambah konfigurasi unit", unit: "Konfigurasi", type: "Jenis aircond",
    wall: "Jenis dinding", cassette: "Kaset siling", floor: "Jenis berdiri", other: "Lain-lain / tidak pasti", capacity: "Kapasiti (julat HP)", quantity: "Bilangan unit", inverter: "Jenis inverter", inverterYes: "Inverter", inverterNo: "Bukan inverter", unsure: "Tidak pasti", brand: "Jenama (pilihan)", brandHelp: "Jenama dan pilihan inverter direkodkan untuk sebut harga sahaja; tiada pelarasan harga diterbitkan.", replacing: "Menggantikan unit sedia ada? Masukkan kadar penanggalan yang disenaraikan", replaceHelp: "Penanggalan dipaparkan sebagai item berasingan pada kadar yang diterbitkan. Caj pelupusan tidak dinyatakan.", copper: "Paip tembaga tambahan diperlukan (jumlah kaki bagi unit ini)",
    extraRequirements: "Bahan / kerja pemasangan tambahan", extraHelp: "Masukkan kuantiti tambahan yang anda tahu sahaja. Ini kadar berasingan yang diterbitkan, bukan elaun standard; kuantiti yang termasuk tidak dinyatakan dalam senarai harga.", insulation: "Penebat tambahan (kaki)", wire: "Wayar elektrik tambahan (kaki)", drain: "Paip saliran tambahan (kaki)", pvc: "Casing PVC kecil (kaki)", metal: "Trunking logam (kaki)", copperCasing: "Casing paip tembaga (kaki)", concealment: "Tebuk / sembunyi paip pada dinding (kaki)", bracket: "Pendakap luar standard (set)", heavyBracket: "Pendakap luar tugas berat (set)", wallBracket: "Pendakap pemasangan dinding (set)", plugPoint: "Titik palam tambahan (titik)", drainPump: "Pemasangan pam saliran (kerja)", rateLabel: "Kadar disenaraikan", perSet: "/ set", perPoint: "/ titik", perJob: "/ kerja",
    problems: "Apakah yang perlu diketahui juruteknik? (pilihan)", issueOptions: ["Kurang sejuk", "Air bocor", "Bunyi luar biasa", "Tidak boleh dihidupkan", "Mungkin berkaitan bahan pendingin", "Lain-lain / tidak pasti"], otherDetails: "Catatan (pilihan)", summary: "Ringkasan sebut harga langsung", listedRates: "Kadar yang diterbitkan", dismantling: "Penanggalan unit sedia ada", materials: "Bahan / kerja tambahan dipilih", labour: "Upah kerja", noSeparateLabour: "Senarai harga diluluskan tidak mengasingkan kadar servis atau pemasangan kepada upah dan peralatan. Tiada pecahan diandaikan.", bulkDiscount: "Diskaun berbilang unit yang diterbitkan", estimate: "Jumlah anggaran", scopeReview: "Skop perlu disahkan", customQuote: "Perlu sebut harga terperinci", subtotalBeforeDiscount: "Subjumlah sebelum diskaun", additionalSubtotal: "Bahan / kerja tambahan (termasuk di atas)", startingAt: "Anggaran bermula pada", installScopeNote: "Amaun pemasangan ialah kadar pemasangan seunit yang diterbitkan sahaja. Bekalan unit dan kuantiti bahan standard yang termasuk tidak dinyatakan; ini bukan harga lengkap bekalan dan pemasangan.", supplyUnknown: "Bekalan peralatan tidak dinyatakan dalam senarai harga diluluskan.", serviceInclude: "Hanya kadar servis yang diterbitkan bagi setiap unit konfigurasi termasuk. Kadar pukal digunakan hanya jika disenaraikan.", excludedRepair: "Pembaikan, diagnosis, bahan pendingin, alat ganti, kerja akses dan pelupusan tidak termasuk. Gejala yang dipilih tidak menambah caj pembaikan atau gas.", selectedAddons: "Item tambahan dipilih", contact: "Minta sebut harga terperinci", name: "Nama anda", phone: "Nombor WhatsApp / telefon", location: "Alamat / kawasan servis", required: "Lengkapkan ruangan ini untuk menyediakan pertanyaan anda.", invalidPhone: "Masukkan nombor telefon yang sah.", detailedQuote: "Hantar konfigurasi dan butiran hubungan anda; pasukan kami akan menyemak skop dan membalas dengan sebut harga bertulis.", quoteCta: "Minta sebut harga terperinci melalui WhatsApp", noAppointment: "Pertanyaan ini tidak menempah atau mengesahkan janji temu.", estimateDisclaimer: "Anggaran sahaja. Amaun akhir bergantung pada pengesahan unit, kuantiti bahan sebenar, akses dan keadaan tapak. Tiada janji temu disahkan.", emptyPrice: "Belum ada item berkadar dipilih.", unitWord: "unit", perFt: "/ kaki", stepsIntro: "Ikuti tiga bahagian ini; jumlah berbutir berubah apabila pilihan dikemas kini.", edit: "Ubah pilihan", installationRate: "Kadar pemasangan", serviceRate: "Kadar servis", rm: "RM", optional: "Pilihan", metres: "kaki", estimateOnly: "Jumlah item berkadar yang diketahui", supportedOnly: "Kadar pemasangan diterbitkan hanya untuk unit dinding dan kaset siling. Jenis lain perlu dinilai.", noPriceDelta: "Harga tidak berubah mengikut jenama, inverter atau jenis premis kerana tiada pelarasan diluluskan disenaraikan.", added: "Ditambah", remove: "Buang", baseScope: "Kadar servis yang diterbitkan",
    howTo: "Cara anggaran ini dikira", included: "Termasuk dalam anggaran ini", excluded: "Tidak termasuk / perlu dinilai", quoteGreeting: "Sila sediakan sebut harga Aircond terperinci.", propertyLabel: "Premis", unitLabel: "Unit", typeLabel: "Jenis", capacityLabel: "Kapasiti", quantityLabel: "Kuantiti", inverterLabel: "Inverter", brandLabel: "Jenama", replacementLabel: "Penggantian", issueLabel: "Gejala dilaporkan", notesLabel: "Catatan", subtotalLabel: "Jumlah item berkadar yang diketahui", nameLabel: "Nama", phoneLabel: "Telefon", locationLabel: "Lokasi", detailQuoteLabel: "Sebut harga terperinci diminta; sila sahkan skop dan caj penuh.", faq: [
      { q: "Adakah ini sebut harga muktamad?", a: "Tidak. Ini anggaran berdasarkan item dalam senarai harga yang diterbitkan. Bahan pemasangan, bekalan peralatan dan skop tapak perlu disahkan dalam sebut harga bertulis." },
      { q: "Adakah pembaikan termasuk dalam anggaran servis?", a: "Tidak. Gejala direkodkan sebagai maklumat sahaja. Diagnosis, bahan pendingin, alat ganti dan kerja pembaikan tidak ditambah secara automatik dan hanya akan disebut harga selepas penilaian." },
      { q: "Adakah diskaun pukal tersedia?", a: "Penganggar hanya menggunakan diskaun unit dinding dan kaset yang disenaraikan untuk servis biasa dan cucian kimia. Tiada diskaun pemasangan atau overhaul kimia diandaikan." },
    ]
  },
  zh: {
    title: "几分钟获取清晰的空调费用估算", intro: "选择安装或保养，逐台配置机组，并在索取书面报价前查看已公布价格与额外材料费用。尚未核实的工程范围会标明需进一步确认。",
    progress: ["选择服务", "配置机组", "核对并询价"], install: "安装", service: "保养与清洗", property: "场所类型", home: "住宅", commercial: "商业", serviceKind: "服务项目", normal: "普通保养", chemical: "化学清洗", overhaul: "化学大拆洗", units: "空调机组", addUnit: "添加另一组机型配置", unit: "配置", type: "空调类型",
    wall: "壁挂机", cassette: "天花卡式机", floor: "落地式", other: "其他 / 不确定", capacity: "匹数范围", quantity: "台数", inverter: "变频类型", inverterYes: "变频", inverterNo: "定频", unsure: "不确定", brand: "品牌（选填）", brandHelp: "品牌和变频信息仅供报价时参考；已公布价格表没有对应的价格调整。", replacing: "是否更换旧机？另列已公布的拆机费", replaceHelp: "拆机费按公布价格单独列出；价格表未说明废旧设备处理费。", copper: "需增加铜管（本组总长度，英尺）",
    extraRequirements: "额外安装材料 / 工程", extraHelp: "只填写已确认需要额外增加的数量。以下为单独公布的收费，不代表标准包含量；价格表没有说明默认包含数量。", insulation: "额外保温材料（英尺）", wire: "额外电线（英尺）", drain: "额外排水管（英尺）", pvc: "小型PVC线槽（英尺）", metal: "金属线槽（英尺）", copperCasing: "铜管线槽（英尺）", concealment: "墙面开槽 / 暗管（英尺）", bracket: "标准室外支架（套）", heavyBracket: "加固室外支架（套）", wallBracket: "墙面安装支架（套）", plugPoint: "新增插座点（点）", drainPump: "排水泵安装（项）", rateLabel: "公布单价", perSet: "/ 套", perPoint: "/ 点", perJob: "/ 项",
    problems: "需要技术人员了解的问题（选填）", issueOptions: ["制冷效果不佳", "漏水", "异响", "无法开机", "疑似制冷剂问题", "其他 / 不确定"], otherDetails: "补充说明（选填）", summary: "实时报价明细", listedRates: "已公布的服务价格", dismantling: "旧机拆卸", materials: "所选材料 / 额外工程", labour: "人工费", noSeparateLabour: "已批准价格表没有将安装或保养价格拆分为人工和设备费用，因此不会自行估算拆分。", bulkDiscount: "已公布的多台优惠", estimate: "预估金额", scopeReview: "需要确认工程范围", customQuote: "需要详细报价", subtotalBeforeDiscount: "折扣前小计", additionalSubtotal: "额外材料 / 工程（已计入上方）", startingAt: "最低约", installScopeNote: "安装金额仅为已公布的单台安装费。价格表未说明设备供应及标准材料包含数量，因此不代表完整的供货安装总价。", supplyUnknown: "已批准价格表未说明是否供应空调设备。", serviceInclude: "仅包含所选机组对应的已公布服务费；仅在有明确价格表时使用批量价格。", excludedRepair: "不含维修、诊断、制冷剂、零件、高空或通道施工及废旧设备处理。所选故障症状不会自动产生维修或加雪种费用。", selectedAddons: "已选额外项目", contact: "索取详细报价", name: "姓名", phone: "WhatsApp / 电话号码", location: "服务地址 / 区域", required: "请填写此项，以便准备报价咨询。", invalidPhone: "请输入有效的电话号码。", detailedQuote: "提交机型配置和联系方式后，团队会核实工程范围并回复书面报价。", quoteCta: "通过 WhatsApp 索取详细报价", noAppointment: "此询价不会自动预约或确认上门时间。", estimateDisclaimer: "仅供估算。最终金额取决于机组资料、实际材料数量、通道及现场情况。此页面不会确认预约。", emptyPrice: "尚未选择有公布价格的项目。", unitWord: "台", perFt: "/ 英尺", stepsIntro: "按以下三个部分填写；更改选项时，明细金额会同步更新。", edit: "修改选择", installationRate: "安装费", serviceRate: "服务费", rm: "RM", optional: "选填", metres: "英尺", estimateOnly: "已知价格项目小计", supportedOnly: "目前仅公布壁挂机和天花卡式机安装价格；其他机型需要评估报价。", noPriceDelta: "价格表未列出品牌、变频或住宅 / 商业类型的调价，因此这些信息不会改变估算金额。", added: "已添加", remove: "移除", baseScope: "已公布服务价格",
    howTo: "估算方式", included: "本估算包含", excluded: "不包含 / 需现场评估", quoteGreeting: "请提供空调项目的详细报价。", propertyLabel: "场所", unitLabel: "机组", typeLabel: "类型", capacityLabel: "匹数", quantityLabel: "数量", inverterLabel: "变频类型", brandLabel: "品牌", replacementLabel: "更换旧机", issueLabel: "故障症状", notesLabel: "备注", subtotalLabel: "已知价格项目小计", nameLabel: "姓名", phoneLabel: "电话", locationLabel: "地址", detailQuoteLabel: "已申请详细报价，请核实完整工程范围和费用。", faq: [
      { q: "这是最终报价吗？", a: "不是。本估算仅根据已公布的价格项目计算。安装材料、设备供应和现场工程范围须在书面报价中确认。" },
      { q: "保养估算是否包含维修？", a: "不包含。所选症状只作为备注提供。诊断、制冷剂、零件和维修不会自动计费，须经检查后另行报价。" },
      { q: "是否有多台优惠？", a: "仅对价格表列明的壁挂机和卡式机普通保养及化学清洗采用批量价格。不假设安装或化学大拆洗有折扣。" },
    ]
  }
};

const WALL_BANDS = ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"];
const CASSETTE_BANDS = ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0–4.5 HP", "5.0–6.0 HP"];
const FLOOR_BANDS = ["3.0–5.0 HP"];
const MATERIAL_FIELDS: { key: AirconMaterialKey; copy: keyof Copy; suffix: "ft" | "set" | "point" | "job"; priceItem: string }[] = [
  { key: "insulationFt", copy: "insulation", suffix: "ft", priceItem: "Extra insulation" },
  { key: "electricalWireFt", copy: "wire", suffix: "ft", priceItem: "Extra electrical wire" },
  { key: "drainPipeFt", copy: "drain", suffix: "ft", priceItem: "Extra drain pipe" },
  { key: "pvcCasingFt", copy: "pvc", suffix: "ft", priceItem: "Small PVC casing" },
  { key: "metalTrunkingFt", copy: "metal", suffix: "ft", priceItem: "Metal trunking" },
  { key: "copperPipeCasingFt", copy: "copperCasing", suffix: "ft", priceItem: "Copper pipe casing" },
  { key: "wallConcealmentFt", copy: "concealment", suffix: "ft", priceItem: "Wall hacking / concealment" },
  { key: "standardBracket", copy: "bracket", suffix: "set", priceItem: "Standard outdoor bracket" },
  { key: "heavyBracket", copy: "heavyBracket", suffix: "set", priceItem: "Heavy-duty outdoor bracket" },
  { key: "wallBracket", copy: "wallBracket", suffix: "set", priceItem: "Wall mounting bracket" },
  { key: "plugPoint", copy: "plugPoint", suffix: "point", priceItem: "Additional plug point" },
  { key: "drainPump", copy: "drainPump", suffix: "job", priceItem: "Drain pump installation" },
];
const materialRate = (priceItem: string) => AIRCON_PRICE_ROWS.find((row) => row.service === "materials" && row.serviceLabel === priceItem && row.unitLabel === "Standard");
const materialRateUnit = (suffix: "ft" | "set" | "point" | "job", t: Copy) => suffix === "ft" ? t.perFt : suffix === "set" ? t.perSet : suffix === "point" ? t.perPoint : t.perJob;
const ISSUE_KEYS = ["not-cold", "leak", "noise", "not-on", "gas", "other"] as const;

function freshUnit(id: string): AirconQuoteUnit {
  return { id, type: "wall", capacity: WALL_BANDS[0], quantity: 1, inverter: "unknown", brand: "", replacement: false, extraCopperPipeFt: 0 };
}
const currency = (locale: Locale, amount: number) => new Intl.NumberFormat(locale === "zh" ? "zh-MY" : locale === "ms" ? "ms-MY" : "en-MY", { style: "currency", currency: "MYR", maximumFractionDigits: 2 }).format(amount);
const capacitiesFor = (type: AirconQuoteType) => type === "wall" ? WALL_BANDS : type === "cassette" ? CASSETTE_BANDS : type === "floor-standing" ? FLOOR_BANDS : ["Not specified"];
const safeNum = (v: string) => Math.max(0, Math.min(1000, Math.floor(Number(v) || 0)));

export function AirconQuotationEstimator({ locale }: Props) {
  const t = COPY[locale];
  const [mode, setMode] = useState<AirconQuoteMode>("installation");
  const [service, setService] = useState<AirconServiceKind>("servicing");
  const [property, setProperty] = useState<"residential" | "commercial">("residential");
  const [units, setUnits] = useState<AirconQuoteUnit[]>([freshUnit("unit-1")]);
  const [materials, setMaterials] = useState<Partial<Record<AirconMaterialKey, number>>>({});
  const [issues, setIssues] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState({ name: "", phone: "", location: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const nextId = useRef(2);
  const estimate = useMemo(() => calculateAirconQuotation({ mode, service, units, materials }), [mode, service, units, materials]);
  const money = (amount: number) => currency(locale, amount);
  const setUnit = (id: string, patch: Partial<AirconQuoteUnit>) => setUnits((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));
  const addUnit = () => setUnits((current) => [...current, freshUnit(`unit-${nextId.current++}`)]);
  const toggleIssue = (key: string) => setIssues((current) => current.includes(key) ? current.filter((x) => x !== key) : [...current, key]);
  const selectedIssueLabels = issues.map((key) => t.issueOptions[ISSUE_KEYS.indexOf(key as typeof ISSUE_KEYS[number])]).filter(Boolean);

  const quoteMessage = [
    t.quoteGreeting,
    `${t.propertyLabel}: ${property === "residential" ? t.home : t.commercial}`,
    ...units.map((unit, index) => `${t.unitLabel} ${index + 1}: ${t.typeLabel} ${labelType(unit.type, t)} · ${t.capacityLabel} ${unit.capacity} · ${t.quantityLabel} ${unit.quantity} ${t.unitWord} · ${t.inverterLabel} ${unit.inverter === "inverter" ? t.inverterYes : unit.inverter === "non-inverter" ? t.inverterNo : t.unsure}${unit.brand ? ` · ${t.brandLabel}: ${unit.brand}` : ""}${mode === "installation" && unit.replacement ? ` · ${t.replacementLabel}` : ""}${mode === "installation" && unit.extraCopperPipeFt ? ` · ${t.copper}: ${unit.extraCopperPipeFt} ft` : ""}`),
    ...(mode === "installation" ? MATERIAL_FIELDS.filter(({ key }) => (materials[key] ?? 0) > 0).map(({ key, copy }) => `${String(t[copy])}: ${materials[key]}`) : [`${t.serviceKind}: ${serviceLabel(service, t)}`, `${t.issueLabel}: ${selectedIssueLabels.length ? selectedIssueLabels.join(", ") : t.unsure}`, ...(notes ? [`${t.notesLabel}: ${notes}`] : [])]),
    `${t.subtotalLabel}: ${money(estimate.total)}`,
    ...(estimate.discount > 0 ? [`${t.bulkDiscount}: ${money(estimate.discount)}`] : []),
    ...(estimate.quoteRequired ? [t.detailQuoteLabel] : []),
    ...(mode === "installation" ? [t.installScopeNote] : [t.excludedRepair]),
    `${t.nameLabel}: ${contact.name}`, `${t.phoneLabel}: ${contact.phone}`, `${t.locationLabel}: ${contact.location}`,
    t.noAppointment,
  ].join("\n");

  const submitEnquiry = () => {
    const nextErrors: Record<string, string> = {};
    if (!contact.name.trim()) nextErrors.name = t.required;
    if (!contact.location.trim()) nextErrors.location = t.required;
    if (!contact.phone.trim()) nextErrors.phone = t.required;
    else if (contact.phone.replace(/\D/g, "").length < 7) nextErrors.phone = t.invalidPhone;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(quoteMessage)}`, "_blank", "noopener,noreferrer");
  };

  const baseLines = estimate.lines.filter((line) => line.kind === "base");
  const dismantlingLines = estimate.lines.filter((line) => line.kind === "dismantling");
  const materialLines = estimate.lines.filter((line) => line.kind === "material");
  const additionalSubtotal = materialLines.reduce((sum, line) => sum + line.gross, 0);
  const additionalNotPriced = estimate.unsupportedTypes.length > 0;
  const allContactFields = [
    { key: "name" as const, label: t.name, type: "text" },
    { key: "phone" as const, label: t.phone, type: "tel" },
    { key: "location" as const, label: t.location, type: "text" },
  ];

  return (
    <section id="aircon-quotation-estimator" aria-labelledby="aircon-estimator-title" className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <header className="mb-5">
        <h2 id="aircon-estimator-title" className="text-xl font-black text-slate-900 sm:text-2xl">{t.title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{t.intro}</p>
      </header>
      <ol aria-label={t.stepsIntro} className="mb-5 grid grid-cols-3 gap-2">
        {t.progress.map((step, index) => <li key={step} className="flex min-w-0 items-center gap-2 rounded-xl bg-sky-50 px-2.5 py-2 text-xs font-bold text-sky-900 sm:px-3 sm:text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs text-white">{index + 1}</span><span className="truncate">{step}</span></li>)}
      </ol>
      <p className="mb-5 text-xs leading-5 text-slate-500">{t.stepsIntro}</p>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.8fr)]">
        <div className="min-w-0 space-y-4">
          <section aria-labelledby="aircon-step-1" className="rounded-2xl border border-slate-200 p-4 sm:p-5">
            <h3 id="aircon-step-1" className="text-base font-extrabold text-slate-900">1. {t.progress[0]}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <ChoiceCard label={t.install} detail={locale === "en" ? "New or replacement work" : locale === "ms" ? "Kerja baharu atau penggantian" : "新装或更换旧机"} selected={mode === "installation"} onClick={() => setMode("installation")} />
              <ChoiceCard label={t.service} detail={locale === "en" ? "Regular, chemical wash or overhaul" : locale === "ms" ? "Servis biasa, cucian atau overhaul kimia" : "普通保养、化学清洗或大拆洗"} selected={mode === "servicing"} onClick={() => setMode("servicing")} />
            </div>
            <Field label={t.property}>
              <select className={selectClass} value={property} onChange={(event) => setProperty(event.target.value as typeof property)}><option value="residential">{t.home}</option><option value="commercial">{t.commercial}</option></select>
            </Field>
            {mode === "servicing" && <Field label={t.serviceKind} help={t.serviceInclude}>
              <select className={selectClass} value={service} onChange={(event) => setService(event.target.value as AirconServiceKind)}><option value="servicing">{t.normal}</option><option value="chemical-wash">{t.chemical}</option><option value="chemical-overhaul">{t.overhaul}</option></select>
            </Field>}
          </section>

          <section aria-labelledby="aircon-step-2" className="space-y-3 rounded-2xl border border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><h3 id="aircon-step-2" className="text-base font-extrabold text-slate-900">2. {t.progress[1]}</h3><button type="button" onClick={addUnit} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-200 px-3 py-2 text-sm font-bold text-sky-800 hover:bg-sky-50"><Plus className="h-4 w-4"/>{t.addUnit}</button></div>
            {units.map((unit, index) => {
              const options = capacitiesFor(unit.type);
              const installationUnsupported = mode === "installation" && unit.type !== "wall" && unit.type !== "cassette";
              const copperRate = AIRCON_PRICE_ROWS.find((row) => row.service === "materials" && row.serviceLabel === "Copper pipe" && row.unitLabel === unit.capacity);
              return <article key={unit.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-2"><h4 className="text-sm font-extrabold text-slate-800">{t.unit} {index + 1}</h4>{units.length > 1 && <button type="button" onClick={() => setUnits((current) => current.filter((x) => x.id !== unit.id))} aria-label={`${t.remove} ${t.unit} ${index + 1}`} className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-bold text-rose-700 hover:bg-rose-50"><Trash2 className="h-4 w-4"/>{t.remove}</button>}</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t.type}><select className={selectClass} value={unit.type} onChange={(event) => { const type = event.target.value as AirconQuoteType; setUnit(unit.id, { type, capacity: capacitiesFor(type)[0] }); }}><option value="wall">{t.wall}</option><option value="cassette">{t.cassette}</option><option value="floor-standing">{t.floor}</option><option value="other">{t.other}</option></select></Field>
                  <Field label={t.capacity}><select className={selectClass} value={unit.capacity} onChange={(event) => setUnit(unit.id, { capacity: event.target.value })}>{options.map((capacity) => <option key={capacity} value={capacity}>{capacity}</option>)}</select></Field>
                  <Field label={t.quantity}><input className={inputClass} type="number" inputMode="numeric" min={1} max={100} step={1} value={unit.quantity} onChange={(event) => setUnit(unit.id, { quantity: Math.max(1, Math.min(100, Math.floor(Number(event.target.value) || 1))) })}/></Field>
                  <Field label={t.inverter}><select className={selectClass} value={unit.inverter} onChange={(event) => setUnit(unit.id, { inverter: event.target.value as AirconQuoteUnit["inverter"] })}><option value="unknown">{t.unsure}</option><option value="inverter">{t.inverterYes}</option><option value="non-inverter">{t.inverterNo}</option></select></Field>
                  <Field label={t.brand} help={t.brandHelp}><input className={inputClass} type="text" maxLength={60} value={unit.brand} onChange={(event) => setUnit(unit.id, { brand: event.target.value })} placeholder={t.optional}/></Field>
                  {mode === "installation" && !installationUnsupported && <Field label={`${t.copper} · ${t.rateLabel}: ${copperRate ? `${money(copperRate.amount)} ${t.perFt}` : t.customQuote}`} help={t.extraHelp}><input className={inputClass} type="number" inputMode="numeric" min={0} max={1000} value={unit.extraCopperPipeFt} onChange={(event) => setUnit(unit.id, { extraCopperPipeFt: safeNum(event.target.value) })}/></Field>}
                </div>
                {mode === "installation" && <label className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4" checked={unit.replacement} onChange={(event) => setUnit(unit.id, { replacement: event.target.checked })}/><span>{t.replacing}<span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{t.replaceHelp}</span></span></label>}
                {installationUnsupported && <p role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{t.supportedOnly}</p>}
              </article>;
            })}
          </section>

          {mode === "installation" ? <section aria-labelledby="aircon-step-3-install" className="rounded-2xl border border-slate-200 p-4 sm:p-5">
            <h3 id="aircon-step-3-install" className="text-base font-extrabold text-slate-900">3. {t.extraRequirements}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{t.extraHelp}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">{MATERIAL_FIELDS.map(({ key, copy, suffix, priceItem }) => {
              const rate = materialRate(priceItem);
              const rateText = rate ? `${rate.priceKind === "from" ? `${t.startingAt} ` : ""}${money(rate.amount)} ${materialRateUnit(suffix, t)}` : t.customQuote;
              return <Field key={key} label={`${String(t[copy])} · ${t.rateLabel}: ${rateText}`}><input className={inputClass} type="number" inputMode="numeric" min={0} max={1000} value={materials[key] ?? 0} onChange={(event) => setMaterials((current) => ({ ...current, [key]: safeNum(event.target.value) }))}/></Field>;
            })}</div>
          </section> : <section aria-labelledby="aircon-step-3-service" className="rounded-2xl border border-slate-200 p-4 sm:p-5">
            <h3 id="aircon-step-3-service" className="text-base font-extrabold text-slate-900">3. {t.problems}</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">{t.issueOptions.map((label, index) => <label key={ISSUE_KEYS[index]} className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700"><input type="checkbox" checked={issues.includes(ISSUE_KEYS[index])} onChange={() => toggleIssue(ISSUE_KEYS[index])}/>{label}</label>)}</div>
            <p className="mt-3 rounded-xl border border-sky-100 bg-sky-50 p-3 text-xs leading-5 text-sky-900">{t.excludedRepair}</p>
            <Field label={t.otherDetails}><textarea className={`${inputClass} min-h-24`} value={notes} maxLength={500} onChange={(event) => setNotes(event.target.value)}/></Field>
          </section>}

          <section aria-labelledby="aircon-contact" className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 sm:p-5">
            <h3 id="aircon-contact" className="text-base font-extrabold text-slate-900">{t.contact}</h3><p className="mt-1 text-xs leading-5 text-slate-600">{t.detailedQuote}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">{allContactFields.map((field) => <Field key={field.key} label={field.label} error={errors[field.key]}><input className={`${inputClass} ${errors[field.key] ? "border-rose-500" : ""}`} type={field.type} autoComplete={field.key === "name" ? "name" : field.key === "phone" ? "tel" : "street-address"} value={contact[field.key]} onChange={(event) => { setContact((current) => ({ ...current, [field.key]: event.target.value })); setErrors((current) => ({ ...current, [field.key]: "" })); }}/></Field>)}</div>
            <button type="button" onClick={submitEnquiry} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-center text-sm font-extrabold text-white hover:bg-[#128C7E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200"><MessageCircle className="h-5 w-5"/>{t.quoteCta}<ArrowRight className="h-4 w-4"/></button>
            <p className="mt-2 text-center text-xs text-slate-600">{t.noAppointment}</p>
          </section>
        </div>

        <aside aria-live="polite" className="order-first h-fit rounded-2xl border border-sky-200 bg-slate-50 p-4 sm:p-5 xl:sticky xl:top-24 xl:order-none">
          <h3 className="text-base font-extrabold text-slate-900">{t.summary}</h3>
          <div className="mt-3 space-y-2 border-b border-slate-200 pb-3 text-sm">
            <div className="flex justify-between gap-3 text-slate-600"><span>{t.subtotalBeforeDiscount}</span><span>{money(estimate.subtotal)}</span></div>
            {additionalSubtotal > 0 && <div className="flex justify-between gap-3 text-xs text-slate-500"><span>{t.additionalSubtotal}</span><span>{money(additionalSubtotal)}</span></div>}
            {estimate.discount > 0 && <div className="flex justify-between gap-3 font-bold text-emerald-800"><span>{t.bulkDiscount}</span><span>−{money(estimate.discount)}</span></div>}
            <div className="flex items-start justify-between gap-2 border-t border-slate-200 pt-2"><span className="font-semibold text-slate-600">{estimate.quoteRequired || estimate.scopeNeedsConfirmation ? t.estimateOnly : t.estimate}</span><strong className="text-right text-xl font-black text-sky-900">{estimate.fromPrice ? `${t.startingAt} ${money(estimate.total)}` : money(estimate.total)}</strong></div>
          </div>
          <div className="mt-4 space-y-4 text-sm">
            <Breakdown title={mode === "installation" ? t.installationRate : t.baseScope} lines={baseLines} t={t} money={money} />
            {dismantlingLines.length > 0 && <Breakdown title={t.dismantling} lines={dismantlingLines} t={t} money={money} />}
            {materialLines.length > 0 && <Breakdown title={t.materials} lines={materialLines} t={t} money={money} />}
            {!estimate.lines.length && <p className="rounded-xl bg-white p-3 text-xs text-slate-500">{t.emptyPrice}</p>}
          </div>
          {mode === "installation" ? <div className="mt-4 space-y-3 text-xs leading-5">
            <Notice>{t.installScopeNote}</Notice><Notice>{t.supplyUnknown}</Notice>
            {estimate.scopeNeedsConfirmation && <Notice>{t.noSeparateLabour}</Notice>}
            <ScopeList title={t.included} items={[t.installationRate, ...materialLines.map((line) => `${line.service} × ${line.quantity}`)]}/>
            <ScopeList title={t.excluded} items={[t.supplyUnknown, t.excludedRepair]}/>
          </div> : <div className="mt-4 space-y-3 text-xs leading-5"><Notice>{t.serviceInclude}</Notice><ScopeList title={t.excluded} items={[t.excludedRepair]}/></div>}
          {additionalNotPriced && <p role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-bold leading-5 text-amber-900">{t.customQuote}: {t.supportedOnly}</p>}
          {estimate.quoteRequired && <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-bold leading-5 text-amber-900">{t.customQuote}</p>}
          <p className="mt-3 text-xs leading-5 text-slate-600">{t.noPriceDelta}</p>
          <p className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-5 text-slate-600">{t.estimateDisclaimer}</p>
        </aside>
      </div>
    </section>
  );
}

function labelType(type: AirconQuoteType, t: Copy) {
  return type === "wall" ? t.wall : type === "cassette" ? t.cassette : type === "floor-standing" ? t.floor : t.other;
}
function serviceLabel(service: AirconServiceKind, t: Copy) {
  return service === "servicing" ? t.normal : service === "chemical-wash" ? t.chemical : t.overhaul;
}
function Field({ label, help, error, children }: { label: string; help?: string; error?: string; children: React.ReactNode }) {
  return <label className="block min-w-0 text-sm font-bold text-slate-700"><span>{label}</span>{children}{help && <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{help}</span>}{error && <span role="alert" className="mt-1 block text-xs font-semibold text-rose-700">{error}</span>}</label>;
}
function ChoiceCard({ label, detail, selected, onClick }: { label: string; detail: string; selected: boolean; onClick: () => void }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className={`flex min-h-20 items-start gap-3 rounded-2xl border p-4 text-left transition ${selected ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100" : "border-slate-200 bg-white hover:border-sky-300"}`}><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-sky-700 bg-sky-700 text-white" : "border-slate-300"}`}>{selected && <Check className="h-3.5 w-3.5"/>}</span><span><span className="block font-extrabold text-slate-900">{label}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{detail}</span></span></button>;
}
const selectClass = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-100";
const inputClass = selectClass;
function Notice({ children }: { children: React.ReactNode }) { return <p className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-950"><Info className="mt-0.5 h-4 w-4 shrink-0"/>{children}</p>; }
function ScopeList({ title, items }: { title: string; items: string[] }) { return <div className="rounded-xl border border-slate-200 bg-white p-3"><h4 className="font-extrabold text-slate-800">{title}</h4><ul className="mt-1 list-disc space-y-1 pl-4 text-slate-600">{items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul></div>; }
function Breakdown({ title, lines, t, money }: { title: string; lines: ReturnType<typeof calculateAirconQuotation>["lines"]; t: Copy; money: (amount: number) => string }) {
  if (!lines.length) return null;
  return <div><h4 className="mb-2 text-xs font-black uppercase tracking-wide text-slate-500">{title}</h4><ul className="space-y-2">{lines.map((line) => {
    const itemName = line.kind === "material" ? materialLabel(line.service, t) : `${line.kind === "dismantling" ? t.dismantling : line.service === "installation" ? t.installationRate : serviceLabel(line.service as AirconServiceKind, t)}`;
    const context = line.kind === "material" ? line.capacity === "Standard" ? "" : ` · ${line.capacity}` : `${labelType(line.type, t)} · ${line.capacity} · ${line.quantity} ${t.unitWord}`;
    const listRate = line.quantity ? line.gross / line.quantity : line.rate;
    return <li key={line.id} className="flex justify-between gap-2 border-b border-slate-200 pb-2"><span className="min-w-0 text-xs leading-5 text-slate-700">{itemName}{context}<span className="block text-[11px] text-slate-500">{line.quantity} × {money(listRate)}{line.priceKind === "from" ? "+" : ""}</span>{line.discount > 0 && <span className="block text-[11px] font-semibold text-emerald-700">{t.bulkDiscount}: −{money(line.discount)}</span>}</span><strong className="shrink-0 text-xs text-slate-900">{money(line.gross)}</strong></li>;
  })}</ul></div>;
}
function materialLabel(value: string, t: Copy) {
  const labels: Record<string, string> = {
    "Copper pipe": t.copper, "Extra insulation": t.insulation, "Extra electrical wire": t.wire,
    "Extra drain pipe": t.drain, "Small PVC casing": t.pvc, "Metal trunking": t.metal,
    "Copper pipe casing": t.copperCasing, "Wall hacking / concealment": t.concealment,
    "Standard outdoor bracket": t.bracket, "Heavy-duty outdoor bracket": t.heavyBracket,
    "Wall mounting bracket": t.wallBracket, "Additional plug point": t.plugPoint,
    "Drain pump installation": t.drainPump,
  };
  return labels[value] ?? t.materials;
}
