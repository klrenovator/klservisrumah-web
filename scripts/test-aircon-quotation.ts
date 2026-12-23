import assert from "node:assert/strict";
import { AIRCON_PRICE_ROWS, getAirconBulkPrice } from "../config/aircon-pricing.ts";
import { calculateAirconQuotation, type AirconQuoteInput } from "../config/aircon-quotation-pricing.ts";

const unit = (id: string, overrides: Partial<AirconQuoteInput["units"][number]> = {}) => ({
  id, type: "wall" as const, capacity: "1.0–1.5 HP", quantity: 1,
  inverter: "unknown" as const, brand: "", replacement: false, extraCopperPipeFt: 0, ...overrides,
});
const quote = (overrides: Partial<AirconQuoteInput>): ReturnType<typeof calculateAirconQuotation> => calculateAirconQuotation({
  mode: "servicing", service: "servicing", units: [unit("one")], materials: {}, ...overrides,
});

// Every published installation band is callable at its stated per-unit rate.
for (const row of AIRCON_PRICE_ROWS.filter((item) => item.service === "installation")) {
  const result = quote({ mode: "installation", units: [unit("install", { type: row.unit as "wall" | "cassette", capacity: row.capacity!, quantity: 2 })] });
  assert.equal(result.total, row.amount * 2, `installation rate ${row.unit}/${row.capacity}`);
}

// Replacement charges show as a separate listed dismantling line; selected
// material quantities use their central rate-card prices, not UI literals.
const install = quote({
  mode: "installation",
  units: [unit("replace", { replacement: true, quantity: 2, extraCopperPipeFt: 10 })],
  materials: { plugPoint: 1, drainPump: 1 },
});
assert.deepEqual(install.lines.map((line) => line.kind), ["base", "dismantling", "material", "material", "material"]);
assert.equal(install.total, 1740);
assert.equal(install.discount, 0);
assert.equal(install.quoteRequired, true, "starting-price drain pump must require confirmation");
assert.equal(install.scopeNeedsConfirmation, true, "installation scope is not represented as a complete package");

// Different configuration rows with the same unit/capacity share the matching
// approved bulk tier, while remaining separate lines in the quote.
const bulkNormal = quote({ units: [unit("inv", { quantity: 3 }), unit("fixed", { quantity: 2, inverter: "non-inverter" })] });
assert.equal(bulkNormal.lines.length, 2);
assert.equal(bulkNormal.subtotal, 600);
assert.equal(bulkNormal.discount, 30);
assert.equal(bulkNormal.total, 570);
assert.equal(bulkNormal.lines[0].rate, 114);

const bulkWash = quote({ service: "chemical-wash", units: [unit("wash", { quantity: 10 })] });
assert.equal(bulkWash.total, 1440);
assert.equal(bulkWash.discount, 160);

// Chemical overhaul has published per-unit prices but no listed bulk discount.
const overhaul = quote({ service: "chemical-overhaul", units: [unit("overhaul", { quantity: 2 })] });
assert.equal(overhaul.total, 1280);
assert.equal(overhaul.discount, 0);

// Cassette bulk pricing starts at five units; smaller counts retain individual
// published prices. Floor-standing servicing is supported without a discount.
const cassetteFour = quote({ units: [unit("cassette-4", { type: "cassette", quantity: 4 })] });
assert.equal(cassetteFour.total, 640);
const cassetteFive = quote({ units: [unit("cassette-5", { type: "cassette", quantity: 5 })] });
assert.equal(cassetteFive.total, 760);
const floorService = quote({ units: [unit("floor", { type: "floor-standing", capacity: "3.0–5.0 HP", quantity: 2 })] });
assert.equal(floorService.total, 700);

// 100+ uses the listed tier but requests a detailed quote; floor-standing
// installation and other unpriced installation types never invent a price.
const hundred = quote({ units: [unit("hundred", { quantity: 100 })] });
assert.equal(hundred.total, getAirconBulkPrice("wall", "normal", 0, 100).price * 100);
assert.equal(hundred.quoteRequired, true);
const unsupportedInstall = quote({ mode: "installation", units: [unit("unsupported", { type: "floor-standing", capacity: "3.0–5.0 HP" })] });
assert.equal(unsupportedInstall.total, 0);
assert.equal(unsupportedInstall.quoteRequired, true);
assert.deepEqual(unsupportedInstall.unsupportedTypes, ["floor-standing"]);

console.log("Aircon quotation pricing tests passed: installation bands, dismantling, materials, bulk tiers, multiple configurations, servicing, chemical wash/overhaul and unsupported-scope safeguards.");
