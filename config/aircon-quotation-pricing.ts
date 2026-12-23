/**
 * Central calculation layer for the Aircon Quotation Estimator.
 * Every amount is looked up from the approved rate card and its existing bulk
 * service tables. Unsupported scopes are flagged, never priced by assumption.
 */
import {
  AIRCON_BULK_CASSETTE,
  AIRCON_BULK_WALL,
  AIRCON_PRICE_ROWS,
  getAirconBulkPrice,
  getAirconPrice,
  type AirconPriceKind,
} from "@/config/aircon-pricing";

export type AirconQuoteMode = "installation" | "servicing";
export type AirconQuoteType = "wall" | "cassette" | "floor-standing" | "other";
export type AirconServiceKind = "servicing" | "chemical-wash" | "chemical-overhaul";
export type AirconMaterialKey =
  | "insulationFt" | "electricalWireFt" | "drainPipeFt" | "pvcCasingFt"
  | "metalTrunkingFt" | "copperPipeCasingFt" | "wallConcealmentFt"
  | "standardBracket" | "heavyBracket" | "wallBracket" | "plugPoint" | "drainPump";

export type AirconQuoteUnit = {
  id: string;
  type: AirconQuoteType;
  capacity: string;
  quantity: number;
  inverter: "inverter" | "non-inverter" | "unknown";
  brand: string;
  replacement: boolean;
  extraCopperPipeFt: number;
};

export type AirconQuoteInput = {
  mode: AirconQuoteMode;
  service: AirconServiceKind;
  units: AirconQuoteUnit[];
  materials: Partial<Record<AirconMaterialKey, number>>;
};

export type AirconQuoteLine = {
  id: string;
  kind: "base" | "dismantling" | "material";
  service: string;
  type: AirconQuoteType;
  capacity: string;
  quantity: number;
  rate: number;
  gross: number;
  amount: number;
  discount: number;
  priceKind: AirconPriceKind;
  quoteRequired: boolean;
};

export type AirconQuoteResult = {
  lines: AirconQuoteLine[];
  subtotal: number;
  discount: number;
  total: number;
  fromPrice: boolean;
  quoteRequired: boolean;
  scopeNeedsConfirmation: boolean;
  unsupportedTypes: AirconQuoteType[];
};

const capacityIndex = (type: "wall" | "cassette", capacity: string): number => type === "wall"
  ? AIRCON_BULK_WALL.bands.indexOf(capacity as (typeof AIRCON_BULK_WALL.bands)[number])
  : AIRCON_BULK_CASSETTE.bands.indexOf(capacity as (typeof AIRCON_BULK_CASSETTE.bands)[number]);
const roundMoney = (amount: number) => Math.round((amount + Number.EPSILON) * 100) / 100;
const safeUnits = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(100, Math.floor(value))) : 0;
const safeMeasure = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(1000, Math.floor(value))) : 0;

function addLine(
  lines: AirconQuoteLine[],
  input: Omit<AirconQuoteLine, "gross" | "amount" | "discount"> & { rate: number; quantity: number },
) {
  const amount = roundMoney(input.rate * input.quantity);
  lines.push({ ...input, gross: amount, amount, discount: 0 });
}

/** Calculate line items from approved published rows only. */
export function calculateAirconQuotation(input: AirconQuoteInput): AirconQuoteResult {
  const lines: AirconQuoteLine[] = [];
  const unsupported = new Set<AirconQuoteType>();
  const units = input.units.map((unit) => ({ ...unit, quantity: safeUnits(unit.quantity) }));

  for (const unit of units) {
    if (!unit.quantity) continue;
    if (input.mode === "installation") {
      if (unit.type !== "wall" && unit.type !== "cassette") {
        unsupported.add(unit.type);
        continue;
      }
      const install = getAirconPrice("installation", unit.type, unit.capacity);
      if (!install) {
        unsupported.add(unit.type);
        continue;
      }
      addLine(lines, {
        id: `${unit.id}-install`, kind: "base", service: "installation", type: unit.type,
        capacity: unit.capacity, quantity: unit.quantity, rate: install.amount,
        priceKind: install.priceKind, quoteRequired: false,
      });
      if (unit.replacement) {
        const dismantling = getAirconPrice("dismantling", unit.type, unit.capacity);
        if (dismantling) {
          addLine(lines, {
            id: `${unit.id}-dismantle`, kind: "dismantling", service: "dismantling", type: unit.type,
            capacity: unit.capacity, quantity: unit.quantity, rate: dismantling.amount,
            priceKind: dismantling.priceKind, quoteRequired: false,
          });
        } else unsupported.add(unit.type);
      }
      const copperFeet = safeMeasure(unit.extraCopperPipeFt);
      const copperRate = AIRCON_PRICE_ROWS.find((row) => row.service === "materials" && row.serviceLabel === "Copper pipe" && row.unitLabel === unit.capacity);
      if (copperFeet && copperRate) {
        addLine(lines, {
          id: `${unit.id}-copper`, kind: "material", service: "Copper pipe", type: unit.type,
          capacity: unit.capacity, quantity: copperFeet, rate: copperRate.amount,
          priceKind: copperRate.priceKind, quoteRequired: false,
        });
      }
    } else {
      if (unit.type === "other") {
        unsupported.add(unit.type);
        continue;
      }
      const row = getAirconPrice(input.service, unit.type, unit.capacity);
      if (!row) {
        unsupported.add(unit.type);
        continue;
      }
      let rate = row.amount;
      let bulkQuoteRequired = false;
      if (input.service !== "chemical-overhaul" && (unit.type === "wall" || unit.type === "cassette")) {
        const index = capacityIndex(unit.type, unit.capacity);
        if (index >= 0) {
          const sameRateGroupQuantity = units.filter((candidate) => candidate.type === unit.type && candidate.capacity === unit.capacity).reduce((sum, candidate) => sum + candidate.quantity, 0);
          const bulk = getAirconBulkPrice(unit.type, input.service === "servicing" ? "normal" : "wash", index, sameRateGroupQuantity);
          // Cassette bulk pricing begins at five units; below that, retain the
          // individual published rate. 100+ is priced from the listed tier but
          // explicitly requires a detailed confirmation.
          if (bulk.price > 0) {
            rate = bulk.price;
            bulkQuoteRequired = bulk.quoteRequired;
          }
        }
      }
      const gross = roundMoney(row.amount * unit.quantity);
      const amount = roundMoney(rate * unit.quantity);
      lines.push({
        id: `${unit.id}-${input.service}`, kind: "base", service: input.service, type: unit.type,
        capacity: unit.capacity, quantity: unit.quantity, rate, gross, amount,
        discount: Math.max(0, roundMoney(gross - amount)), priceKind: row.priceKind,
        quoteRequired: bulkQuoteRequired,
      });
    }
  }

  if (input.mode === "installation") {
    const materialCatalog: { key: AirconMaterialKey; label: string; unitLabel: string }[] = [
      { key: "insulationFt", label: "Extra insulation", unitLabel: "Standard" },
      { key: "electricalWireFt", label: "Extra electrical wire", unitLabel: "Standard" },
      { key: "drainPipeFt", label: "Extra drain pipe", unitLabel: "Standard" },
      { key: "pvcCasingFt", label: "Small PVC casing", unitLabel: "Standard" },
      { key: "metalTrunkingFt", label: "Metal trunking", unitLabel: "Standard" },
      { key: "copperPipeCasingFt", label: "Copper pipe casing", unitLabel: "Standard" },
      { key: "wallConcealmentFt", label: "Wall hacking / concealment", unitLabel: "Standard" },
      { key: "standardBracket", label: "Standard outdoor bracket", unitLabel: "Standard" },
      { key: "heavyBracket", label: "Heavy-duty outdoor bracket", unitLabel: "Standard" },
      { key: "wallBracket", label: "Wall mounting bracket", unitLabel: "Standard" },
      { key: "plugPoint", label: "Additional plug point", unitLabel: "Standard" },
      { key: "drainPump", label: "Drain pump installation", unitLabel: "Standard" },
    ];
    for (const item of materialCatalog) {
      const quantity = safeMeasure(input.materials[item.key] ?? 0);
      if (!quantity) continue;
      const row = AIRCON_PRICE_ROWS.find((entry) => entry.service === "materials" && entry.serviceLabel === item.label && entry.unitLabel === item.unitLabel);
      if (!row) continue;
      addLine(lines, {
        id: `material-${item.key}`, kind: "material", service: item.label, type: "other",
        capacity: item.unitLabel, quantity, rate: row.amount,
        priceKind: row.priceKind, quoteRequired: false,
      });
    }
  }

  const subtotal = roundMoney(lines.reduce((sum, line) => sum + line.gross, 0));
  const discount = roundMoney(lines.reduce((sum, line) => sum + line.discount, 0));
  const total = roundMoney(subtotal - discount);
  const fromPrice = lines.some((line) => line.priceKind === "from");
  const quoteRequired = unsupported.size > 0 || lines.some((line) => line.quoteRequired || line.priceKind === "from");
  return {
    lines, subtotal, discount, total, fromPrice, quoteRequired,
    scopeNeedsConfirmation: input.mode === "installation",
    unsupportedTypes: [...unsupported],
  };
}
