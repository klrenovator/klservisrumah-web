import type { Answers, EstimateResult, EstimatorSpec, Choice } from "../types";
import { num, asArray, opt } from "./shared";
import type { Translator } from "../../i18n";
import { AIRCON_PRICE_ROWS, getAirconPrice } from "@/config/aircon-pricing";

/**
 * Aircon tool suite — 7 calculators sharing one dictionary namespace.
 *
 * Prices are the published KL Servis Rumah aircon starting prices (the same
 * figures that appear on the service page and pricing guide). Every result is
 * an estimate; the final quotation is always confirmed after inspection.
 */

const INSTALL_BASE: Record<string, { unit: "wall" | "cassette"; capacity: string }> = {
  "wall-1-0": { unit: "wall", capacity: "1.0–1.5 HP" },
  "wall-2-0": { unit: "wall", capacity: "2.0–2.5 HP" },
  "wall-3-0": { unit: "wall", capacity: "3.0–3.5 HP" },
  "cassette-1-0": { unit: "cassette", capacity: "1.0–1.5 HP" },
  "cassette-2-0": { unit: "cassette", capacity: "2.0–2.5 HP" },
  "cassette-3-0": { unit: "cassette", capacity: "3.0–3.5 HP" },
  "cassette-4-0": { unit: "cassette", capacity: "4.0–4.5 HP" },
  "cassette-5-0": { unit: "cassette", capacity: "5.0–6.0 HP" }
};

function estimateCoolingLoad(areaSqFt: number, ceiling: string, exposure: string, occupants: number) {
  const ceilingFactor = ceiling === "high" ? 1.15 : 1;
  const exposureFactor = exposure === "high" ? 1.2 : 1;
  return Math.round((areaSqFt * 60 + Math.max(0, occupants - 2) * 600) * ceilingFactor * exposureFactor);
}
const money = (n: number) => `RM ${n.toLocaleString("en-MY", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const band = (low: number, high: number) => `${money(low)} – ${money(high)}`;

function result(
  t: Translator,
  price: number,
  recommendedService: string,
  serviceHref: string,
  breakdown: { label: string; value: string; note?: string }[]
): EstimateResult {
  // Published aircon rates do not disclose a labour/material allocation.
  const labour = 0;
  const materials = 0;
  return {
    price,
    low: price,
    high: price,
    labour,
    materials,
    showCostSplit: false,
    duration: t("common.duration"),
    recommendedService,
    packageName: t("common.package"),
    serviceHref,
    breakdown,
    addOns: [],
    related: [
      { label: t("common.relatedService"), href: "/services/aircon", desc: t("common.relatedServiceDesc") },
      { label: t("common.relatedPrice"), href: "/services/aircon/cost", desc: t("common.relatedPriceDesc") }
    ],
    assumptions: [t("common.assumption")]
  };
}

/* 1 — Installation cost calculator */
export function buildAirconInstallationCostSpec(t: Translator): EstimatorSpec {
  const capacities = ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0–4.5 HP", "5.0–6.0 HP"];
  const localizeCapacity = (key: string, capacity: string) =>
    t(key).replace(/1\.0[^,]*?HP/, capacity);
  const choices: Choice[] = [
    ...capacities.slice(0, 3).map((capacity, index) => {
      const value = `wall-${["1-0", "2-0", "3-0"][index]}`;
      const row = getAirconPrice("installation", "wall", capacity);
      return { value, label: localizeCapacity("install.unit.wall1", capacity), hint: capacity, price: row ? money(row.amount) : undefined, popular: index === 0 };
    }),
    ...capacities.map((capacity, index) => {
      const value = `cassette-${["1-0", "2-0", "3-0", "4-0", "5-0"][index]}`;
      const row = getAirconPrice("installation", "cassette", capacity);
      return { value, label: localizeCapacity("install.unit.cassette", capacity), hint: capacity, price: row ? money(row.amount) : undefined };
    })
  ];
  return {
    slug: "aircon-installation-cost",
    name: t("install.meta.name"),
    serviceSlug: "aircon",
    defaults: { unit: "wall-1-0" },
    steps: [
      {
        id: "unit", title: t("install.steps.unit.title"), subtitle: t("install.steps.unit.subtitle"), icon: "🧊",
        fields: [{ id: "unit", kind: "cards", label: t("install.fields.unit"), required: true, columns: 2, choices }]
      }
    ],
    compute: (answers: Answers) => {
      const unit = String(answers.unit ?? "wall-1-0");
      const selection = INSTALL_BASE[unit] ?? INSTALL_BASE["wall-1-0"];
      const baseRow = getAirconPrice("installation", selection.unit, selection.capacity);
      if (!baseRow) throw new Error(`Missing approved installation rate for ${selection.unit}/${selection.capacity}`);
      const price = baseRow.amount;
      const breakdown = [
        { label: t("install.breakdown.base"), value: money(price), note: t("install.breakdown.baseNote") }
      ];
      return result(t, price, t("install.result.service"), "/services/aircon/installation", breakdown);
    }
  };
}

/* 2 — Gas top-up cost calculator */
export function buildAirconGasTopupCostSpec(t: Translator): EstimatorSpec {
  return {
    slug: "aircon-gas-topup-cost",
    name: t("gas.meta.name"),
    serviceSlug: "aircon",
    defaults: { gas: "r410a", psi: 0 },
    steps: [
      {
        id: "gas", title: t("gas.steps.gas.title"), subtitle: t("gas.steps.gas.subtitle"), icon: "⛽",
        fields: [{ id: "gas", kind: "cards", label: t("gas.fields.gas"), required: true, columns: 1, choices: [
          { value: "r22", label: t("gas.types.r22"), price: "RM 2.50 / PSI" },
          { value: "r410a", label: t("gas.types.r410a"), price: "RM 3.00 / PSI", popular: true },
          { value: "r32", label: t("gas.types.r32"), price: "RM 3.00 / PSI" }
        ] }]
      },
      {
        id: "amount", title: t("gas.steps.amount.title"), subtitle: t("gas.steps.amount.subtitle"), icon: "🧮",
        fields: [
          { id: "psi", kind: "slider", label: t("gas.fields.psi"), min: 0, max: 100, step: 1, defaultValue: 0, format: (v: number) => `${v} PSI` }
        ]
      }
    ],
    compute: (answers: Answers) => {
      const gas = String(answers.gas ?? "r410a");
      const psi = num(answers.psi, 0);
      const gasRow = AIRCON_PRICE_ROWS.find((row) => row.service === "gas" && row.unitLabel === gas.toUpperCase());
      if (!gasRow) throw new Error(`Missing approved refrigerant rate for ${gas}`);
      const rate = gasRow.amount;
      const gasCost = psi * rate;
      // Gas is not offered as a symptom-based diagnosis: this estimate always
      // includes the approved leak-detection step before any top-up is advised.
      const leakDetection = AIRCON_PRICE_ROWS.find((row) => row.service === "diagnosis" && row.serviceLabel === "Refrigerant leak detection");
      if (!leakDetection) throw new Error("Missing approved refrigerant leak-detection rate");
      const leakCost = leakDetection.amount;
      const price = gasCost + leakCost;
      const breakdown = [
        { label: t("gas.breakdown.gas"), value: `${psi} PSI × ${money(rate)}`, note: money(gasCost) },
        { label: t("gas.breakdown.leak"), value: money(leakCost), note: t("gas.breakdown.leakNote") }
      ];
      return result(t, price, t("gas.result.service"), "/services/aircon/gas-top-up", breakdown);
    }
  };
}

/* 3 — Aircon size calculator */
export function buildAirconSizeCalculatorSpec(t: Translator): EstimatorSpec {
  return {
    slug: "aircon-size-calculator",
    name: t("size.meta.name"),
    serviceSlug: "aircon",
    defaults: { area: 150, ceiling: "standard", exposure: "low", occupancy: 2 },
    steps: [
      {
        id: "room", title: t("size.steps.room.title"), subtitle: t("size.steps.room.subtitle"), icon: "📏",
        fields: [
          { id: "area", kind: "slider", label: t("size.fields.area"), min: 60, max: 1200, step: 10, defaultValue: 150, format: (v: number) => `${v} sq ft` },
          { id: "ceiling", kind: "cards", label: t("size.fields.ceiling"), columns: 1, choices: [
            { value: "standard", label: t("size.ceiling.standard"), popular: true },
            { value: "high", label: t("size.ceiling.high") }
          ] },
          { id: "exposure", kind: "cards", label: t("size.fields.exposure"), columns: 1, choices: [
            { value: "low", label: t("size.exposure.low"), popular: true },
            { value: "high", label: t("size.exposure.high") }
          ] }
        ]
      }
    ],
    compute: (answers: Answers) => {
      const area = num(answers.area, 150);
      const ceiling = String(answers.ceiling ?? "standard");
      const exposure = String(answers.exposure ?? "low");
      const occupants = num(answers.occupancy, 2);
      const btu = estimateCoolingLoad(area, ceiling, exposure, occupants);
      const breakdown = [
        { label: t("size.breakdown.area"), value: `${area} sq ft` },
        { label: t("size.breakdown.btu"), value: `${btu.toLocaleString("en-US")} BTU` }
      ];
      const r = result(t, 0, t("size.breakdown.btu"), "/services/aircon/installation", breakdown);
      r.hidePrice = true;
      r.assumptions = [t("size.method")];
      return r;
    }
  };
}

/* 4 — BTU calculator */
export function buildAirconBtuCalculatorSpec(t: Translator): EstimatorSpec {
  return {
    slug: "aircon-btu-calculator",
    name: t("btu.meta.name"),
    serviceSlug: "aircon",
    defaults: { length: 12, width: 12, height: 9, occupancy: 2 },
    steps: [
      {
        id: "dims", title: t("btu.steps.dims.title"), subtitle: t("btu.steps.dims.subtitle"), icon: "📐",
        fields: [
          { id: "length", kind: "number", label: t("btu.fields.length"), min: 5, max: 60, defaultValue: 12, suffix: "ft" },
          { id: "width", kind: "number", label: t("btu.fields.width"), min: 5, max: 60, defaultValue: 12, suffix: "ft" },
          { id: "occupancy", kind: "slider", label: t("btu.fields.occupancy"), min: 1, max: 10, step: 1, defaultValue: 2, format: (v: number) => `${v} ${t("btu.people")}` }
        ]
      }
    ],
    compute: (answers: Answers) => {
      const L = num(answers.length, 12);
      const W = num(answers.width, 12);
      const area = L * W;
      const occ = num(answers.occupancy, 2);
      const btu = estimateCoolingLoad(area, "standard", "low", occ);
      const breakdown = [
        { label: t("btu.breakdown.area"), value: `${area} sq ft (${L}×${W} ft)` },
        { label: t("btu.breakdown.occupancy"), value: `${occ} ${t("btu.people")}` },
        { label: t("btu.breakdown.btu"), value: `${btu.toLocaleString("en-US")} BTU` }
      ];
      const r = result(t, 0, t("btu.breakdown.btu"), "/services/aircon/installation", breakdown);
      r.hidePrice = true;
      r.assumptions = [t("size.method")];
      return r;
    }
  };
}

/* 5 — Electricity cost calculator */
export function buildAirconElectricityCostSpec(t: Translator): EstimatorSpec {
  return {
    slug: "aircon-electricity-cost",
    name: t("elec.meta.name"),
    serviceSlug: "aircon",
    defaults: { inputKw: 1.1, hours: 8, tariff: 0.5 },
    steps: [
      {
        id: "usage", title: t("elec.steps.usage.title"), subtitle: t("elec.steps.usage.subtitle"), icon: "⚡",
        fields: [
          { id: "inputKw", kind: "number", label: t("elec.fields.inputKw"), min: 0.2, max: 8, defaultValue: 1.1, suffix: "kW" },
          { id: "hours", kind: "slider", label: t("elec.fields.hours"), min: 1, max: 24, step: 1, defaultValue: 8, format: (v: number) => `${v} h` },
          { id: "tariff", kind: "number", label: t("elec.fields.tariff"), min: 0.01, max: 2, defaultValue: 0.5, suffix: "RM/kWh" }
        ]
      }
    ],
    compute: (answers: Answers) => {
      const kw = num(answers.inputKw, 1.1);
      const hours = num(answers.hours, 8);
      const tariff = num(answers.tariff, 0.5);
      const monthly = Math.round(kw * hours * 30 * tariff);
      const breakdown = [
        { label: t("elec.breakdown.usage"), value: `${kw} kW × ${hours} h` },
        { label: t("elec.breakdown.monthly"), value: money(monthly), note: t("elec.breakdown.note", { tariff }) }
      ];
      return result(t, monthly, t("elec.result.service"), "/services/aircon/basic-servicing", breakdown);
    }
  };
}

/* 6 — Inverter savings calculator */
export function buildAirconSavingsCalculatorSpec(t: Translator): EstimatorSpec {
  return {
    slug: "aircon-savings-calculator",
    name: t("save.meta.name"),
    serviceSlug: "aircon",
    defaults: { inputKw: 1.1, hours: 8, tariff: 0.5 },
    steps: [
      {
        id: "usage", title: t("save.steps.usage.title"), subtitle: t("save.steps.usage.subtitle"), icon: "💰",
        fields: [
          { id: "inputKw", kind: "number", label: t("save.fields.inputKw"), min: 0.2, max: 8, defaultValue: 1.1, suffix: "kW" },
          { id: "hours", kind: "slider", label: t("save.fields.hours"), min: 1, max: 24, step: 1, defaultValue: 8, format: (v: number) => `${v} h` },
          { id: "tariff", kind: "number", label: t("save.fields.tariff"), min: 0.01, max: 2, defaultValue: 0.5, suffix: "RM/kWh" }
        ]
      }
    ],
    compute: (answers: Answers) => {
      const kw = num(answers.inputKw, 1.1);
      const hours = num(answers.hours, 8);
      const tariff = num(answers.tariff, 0.5);
      const monthly = Math.round(kw * hours * 30 * tariff * 0.35);
      const breakdown = [
        { label: t("save.breakdown.saving"), value: t("save.breakdown.pct") },
        { label: t("save.breakdown.monthly"), value: money(monthly), note: t("save.breakdown.note", { tariff }) }
      ];
      return result(t, monthly, t("save.result.service"), "/services/aircon/installation", breakdown);
    }
  };
}

/* 7 — Which aircon service do I need (diagnostic) */
export function buildAirconServicePickerSpec(t: Translator): EstimatorSpec {
  const symptoms: Choice[] = [
    { value: "not-cold", label: t("pick.symptoms.notCold") },
    { value: "leaking", label: t("pick.symptoms.leaking") },
    { value: "noise", label: t("pick.symptoms.noise") },
    { value: "smell", label: t("pick.symptoms.smell") },
    { value: "weak", label: t("pick.symptoms.weak") },
    { value: "not-on", label: t("pick.symptoms.notOn") },
    { value: "ice", label: t("pick.symptoms.ice") }
  ];
  return {
    slug: "aircon-service-picker",
    name: t("pick.meta.name"),
    serviceSlug: "aircon",
    defaults: { symptoms: ["not-cold"] },
    steps: [
      {
        id: "symptoms", title: t("pick.steps.symptoms.title"), subtitle: t("pick.steps.symptoms.subtitle"), icon: "🩺",
        fields: [{ id: "symptoms", kind: "multi", label: t("pick.fields.symptoms"), min: 1, choices: symptoms }]
      }
    ],
    compute: (answers: Answers) => {
      const picked = asArray(answers.symptoms);
      const symptoms = picked.map((s) => opt(t, `pick.symptoms.${s}`) ?? s);
      // Symptoms are not diagnoses: in particular, low cooling / icing do not
      // prove refrigerant loss. Route all cases to an inspection first.
      const diagnosis = AIRCON_PRICE_ROWS.find((row) => row.service === "diagnosis" && row.serviceLabel === "Basic troubleshooting");
      if (!diagnosis) throw new Error("Missing approved basic-troubleshooting diagnosis rate");
      const service = t("pick.breakdown.inspection");
      const price = diagnosis.amount;
      const breakdown = [
        { label: t("pick.breakdown.symptoms"), value: symptoms.join(", ") },
        { label: t("pick.breakdown.service"), value: service, note: money(price) }
      ];
      const r = result(t, price, service, "/services/aircon/repair", breakdown);
      r.assumptions = [t("common.assumption"), t("pick.findings.detail")];
      r.findings = picked.map((s) => ({ title: opt(t, `pick.symptoms.${s}`) ?? s, detail: t("pick.findings.detail") }));
      return r;
    }
  };
}
