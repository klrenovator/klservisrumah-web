/**
 * Authoritative Aircon pricing from Alfazal_Air_Care_Simple_Price_List
 * (Price List and Bulk & Discounts tabs; all prices in RM).
 *
 * The supplied sheet's listed service, installation, dismantling, relocation,
 * material, and bulk prices match the values below. It lists material extra
 * rates but does not state standard included/free material lengths; do not
 * infer those allowances. Keep pricing changes here rather than copying rates
 * into components. Price bands are literal sheet values; never derive or
 * round prices at render time.
 */
export type AirconUnit = "wall" | "cassette" | "floor-standing" | "job" | "material" | "annual";
export type AirconPriceKind = "fixed" | "from" | "range" | "annual";
export type AirconServiceKey =
  | "servicing" | "chemical-wash" | "chemical-overhaul" | "installation"
  | "dismantling" | "relocation" | "gas" | "diagnosis" | "leak-repair"
  | "parts" | "pcb" | "compressor" | "materials" | "maintenance-plan";

export type AirconPriceRow = {
  id: string;
  service: AirconServiceKey;
  serviceLabel: string;
  unit: AirconUnit;
  unitLabel: string;
  capacity?: string;
  item?: string;
  amount: number;
  amountTo?: number;
  priceKind: AirconPriceKind;
  chargeUnit: string;
  note?: string;
};

const byCapacity = (
  service: AirconServiceKey,
  serviceLabel: string,
  unit: Exclude<AirconUnit, "job" | "material" | "annual">,
  unitLabel: string,
  capacities: string[],
  prices: number[],
): AirconPriceRow[] => capacities.map((capacity, index) => ({
  id: `${service}:${unit}:${capacity}`,
  service,
  serviceLabel,
  unit,
  unitLabel,
  capacity,
  amount: prices[index],
  priceKind: "fixed",
  chargeUnit: "per unit / visit",
}));

const wallBands = ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"];
const cassetteBands = ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0–4.5 HP", "5.0–6.0 HP"];
const wallCassetteRows = (
  service: AirconServiceKey,
  label: string,
  wallPrices: number[],
  cassettePrices: number[],
) => [
  ...byCapacity(service, label, "wall", "Wall-mounted", wallBands, wallPrices),
  ...byCapacity(service, label, "cassette", "Ceiling cassette", cassetteBands, cassettePrices),
];

const simpleRows = (rows: Omit<AirconPriceRow, "id">[], prefix: string): AirconPriceRow[] =>
  rows.map((row, index) => ({ ...row, id: `${prefix}:${index + 1}` }));

export const AIRCON_PRICE_ROWS: AirconPriceRow[] = [
  ...wallCassetteRows("servicing", "Normal servicing", [120, 140, 170], [160, 200, 230, 290, 340]),
  ...byCapacity("servicing", "Normal servicing", "floor-standing", "Floor standing", ["3.0–5.0 HP"], [350]),
  ...wallCassetteRows("chemical-wash", "Chemical wash", [160, 210, 250], [190, 230, 270, 320, 370]),
  ...byCapacity("chemical-wash", "Chemical wash", "floor-standing", "Floor standing", ["3.0–5.0 HP"], [400]),
  ...wallCassetteRows("chemical-overhaul", "Chemical overhaul", [640, 780, 890], [780, 880, 1070, 1250, 1300]),
  ...byCapacity("installation", "New installation", "wall", "Wall-mounted", wallBands, [360, 420, 460]),
  ...byCapacity("installation", "New installation", "cassette", "Ceiling cassette", cassetteBands, [390, 450, 520, 580, 650]),
  ...byCapacity("dismantling", "Dismantling", "wall", "Wall-mounted", wallBands, [120, 150, 180]),
  ...byCapacity("dismantling", "Dismantling", "cassette", "Ceiling cassette", cassetteBands, [200, 200, 280, 280, 350]),
  ...byCapacity("relocation", "Relocation", "wall", "Wall-mounted", wallBands, [530, 620, 690]),
  ...byCapacity("relocation", "Relocation", "cassette", "Ceiling cassette", cassetteBands, [640, 700, 850, 910, 1050]),
  ...simpleRows([
    { service: "gas", serviceLabel: "R22 gas top-up", unit: "job", unitLabel: "R22", amount: 2.5, priceKind: "from", chargeUnit: "per PSI" },
    { service: "gas", serviceLabel: "R32 gas top-up", unit: "job", unitLabel: "R32", amount: 3, priceKind: "from", chargeUnit: "per PSI" },
    { service: "gas", serviceLabel: "R410A gas top-up", unit: "job", unitLabel: "R410A", amount: 3, priceKind: "from", chargeUnit: "per PSI" },
    { service: "diagnosis", serviceLabel: "Refrigerant leak detection", unit: "job", unitLabel: "Per job", amount: 120, priceKind: "fixed", chargeUnit: "per job" },
    { service: "leak-repair", serviceLabel: "Minor copper leak repair", unit: "job", unitLabel: "Per job", amount: 180, priceKind: "from", chargeUnit: "per job" },
    { service: "leak-repair", serviceLabel: "Major refrigerant leak repair", unit: "job", unitLabel: "Per job", amount: 300, priceKind: "from", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "Basic troubleshooting", unit: "job", unitLabel: "Per job", amount: 120, priceKind: "fixed", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "Advanced electrical diagnosis", unit: "job", unitLabel: "Per job", amount: 150, priceKind: "fixed", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "Inverter system diagnosis", unit: "job", unitLabel: "Per job", amount: 180, priceKind: "fixed", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "Water leakage diagnosis", unit: "job", unitLabel: "Per job", amount: 120, priceKind: "fixed", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "No cooling diagnosis", unit: "job", unitLabel: "Per job", amount: 120, priceKind: "fixed", chargeUnit: "per job" },
    { service: "diagnosis", serviceLabel: "PCB fault diagnosis", unit: "job", unitLabel: "Per job", amount: 150, priceKind: "fixed", chargeUnit: "per job" },
  ], "diagnostics"),
  ...simpleRows([
    { service: "parts", serviceLabel: "Capacitor replacement", unit: "job", unitLabel: "Per job", amount: 180, amountTo: 230, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Relay replacement", unit: "job", unitLabel: "Per job", amount: 150, amountTo: 200, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Contactor replacement", unit: "job", unitLabel: "Per job", amount: 180, amountTo: 250, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Thermistor / temperature sensor", unit: "job", unitLabel: "Per job", amount: 150, amountTo: 200, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Flap / swing motor", unit: "job", unitLabel: "Per job", amount: 150, amountTo: 250, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Indoor fan motor", unit: "job", unitLabel: "Per job", amount: 550, amountTo: 1050, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Outdoor fan motor", unit: "job", unitLabel: "Per job", amount: 550, amountTo: 1050, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Blower motor", unit: "job", unitLabel: "Per job", amount: 350, amountTo: 500, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Fan blade replacement", unit: "job", unitLabel: "Per job", amount: 150, amountTo: 350, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Drain pump replacement", unit: "job", unitLabel: "Per job", amount: 350, amountTo: 550, priceKind: "range", chargeUnit: "per job" },
    { service: "parts", serviceLabel: "Isolator replacement", unit: "job", unitLabel: "Per job", amount: 150, amountTo: 280, priceKind: "range", chargeUnit: "per job" },
  ], "parts"),
  ...simpleRows([
    { service: "pcb", serviceLabel: "PCB minor repair", unit: "job", unitLabel: "Per job", amount: 250, amountTo: 450, priceKind: "range", chargeUnit: "per job" },
    { service: "pcb", serviceLabel: "PCB major repair", unit: "job", unitLabel: "Per job", amount: 450, amountTo: 650, priceKind: "range", chargeUnit: "per job" },
    { service: "pcb", serviceLabel: "Universal PCB replacement", unit: "job", unitLabel: "Per job", amount: 350, amountTo: 550, priceKind: "range", chargeUnit: "per job" },
    { service: "pcb", serviceLabel: "Original OEM PCB replacement", unit: "job", unitLabel: "Per job", amount: 550, amountTo: 1000, priceKind: "range", chargeUnit: "per job" },
    { service: "pcb", serviceLabel: "Inverter PCB replacement", unit: "job", unitLabel: "Per job", amount: 650, amountTo: 1500, priceKind: "range", chargeUnit: "per job" },
    { service: "compressor", serviceLabel: "Compressor repair", unit: "job", unitLabel: "Per job", amount: 450, amountTo: 800, priceKind: "range", chargeUnit: "per job" },
  ], "repair-parts"),
  ...simpleRows([
    { service: "materials", serviceLabel: "Copper pipe", unit: "material", unitLabel: "1.0–1.5 HP", amount: 23, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Copper pipe", unit: "material", unitLabel: "2.0–2.5 HP", amount: 27, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Copper pipe", unit: "material", unitLabel: "3.0–3.5 HP", amount: 32, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Copper pipe", unit: "material", unitLabel: "4.0–4.5 HP", amount: 35, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Copper pipe", unit: "material", unitLabel: "5.0–6.0 HP", amount: 35, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Extra insulation", unit: "material", unitLabel: "Standard", amount: 9, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Extra electrical wire", unit: "material", unitLabel: "Standard", amount: 12, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Extra drain pipe", unit: "material", unitLabel: "Standard", amount: 7, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Small PVC casing", unit: "material", unitLabel: "Standard", amount: 7, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Metal trunking", unit: "material", unitLabel: "Standard", amount: 18, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Copper pipe casing", unit: "material", unitLabel: "Standard", amount: 15, priceKind: "fixed", chargeUnit: "per ft" },
    { service: "materials", serviceLabel: "Standard outdoor bracket", unit: "material", unitLabel: "Standard", amount: 50, priceKind: "fixed", chargeUnit: "per set" },
    { service: "materials", serviceLabel: "Heavy-duty outdoor bracket", unit: "material", unitLabel: "Standard", amount: 85, priceKind: "fixed", chargeUnit: "per set" },
    { service: "materials", serviceLabel: "Wall mounting bracket", unit: "material", unitLabel: "Standard", amount: 50, priceKind: "fixed", chargeUnit: "per set" },
    { service: "materials", serviceLabel: "Additional plug point", unit: "material", unitLabel: "Standard", amount: 150, priceKind: "fixed", chargeUnit: "per point" },
    { service: "materials", serviceLabel: "Drain pump installation", unit: "material", unitLabel: "Standard", amount: 400, priceKind: "from", chargeUnit: "per job" },
    { service: "materials", serviceLabel: "Wall hacking / concealment", unit: "material", unitLabel: "Standard", amount: 30, priceKind: "fixed", chargeUnit: "per ft" },
  ], "materials"),
  ...simpleRows([
    { service: "maintenance-plan", serviceLabel: "Home Basic", unit: "annual", unitLabel: "2 units / year", amount: 399, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Home Standard", unit: "annual", unitLabel: "3 units / year", amount: 599, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Home Premium", unit: "annual", unitLabel: "5 units / year", amount: 999, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Home Plus", unit: "annual", unitLabel: "8 units / year", amount: 1499, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Office Basic", unit: "annual", unitLabel: "5 units / year", amount: 1299, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Office Standard", unit: "annual", unitLabel: "10 units / year", amount: 2199, priceKind: "annual", chargeUnit: "per year" },
    { service: "maintenance-plan", serviceLabel: "Commercial Premium", unit: "annual", unitLabel: "20 units / year", amount: 3999, priceKind: "annual", chargeUnit: "per year" },
  ], "contracts"),
];

export const AIRCON_PRICE_GROUPS: { key: AirconServiceKey; label: string }[] = [
  { key: "servicing", label: "Normal servicing" },
  { key: "chemical-wash", label: "Chemical wash" },
  { key: "chemical-overhaul", label: "Chemical overhaul" },
  { key: "installation", label: "New installation" },
  { key: "dismantling", label: "Dismantling" },
  { key: "relocation", label: "Relocation" },
  { key: "diagnosis", label: "Leak detection & diagnosis" },
  { key: "gas", label: "Gas top-up" },
  { key: "leak-repair", label: "Leak repair" },
  { key: "parts", label: "Parts & repairs" },
  { key: "pcb", label: "PCB repairs & replacement" },
  { key: "compressor", label: "Compressor" },
  { key: "materials", label: "Extra materials" },
  { key: "maintenance-plan", label: "Annual maintenance plans" },
];

export const AIRCON_BULK_WALL = {
  bands: ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
  tiers: ["1–4", "5–9", "10–19", "20–49", "50–99", "100+"],
  discounts: [0, 5, 10, 15, 20, 25],
  normal: [[120, 114, 108, 102, 96, 90], [140, 133, 126, 119, 112, 105], [170, 162, 153, 145, 136, 128]],
  wash: [[160, 152, 144, 136, 128, 120], [210, 200, 189, 179, 168, 158], [250, 238, 225, 213, 200, 188]],
  quoteFromUnits: 100,
} as const;

export const AIRCON_BULK_CASSETTE = {
  bands: ["1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0–4.5 HP", "5.0–6.0 HP"],
  tiers: ["5–9", "10–19", "20–49", "50–99", "100+"],
  discounts: [5, 10, 15, 20, 25],
  normal: [[152,144,136,128,120],[190,180,170,160,150],[219,207,196,184,173],[276,261,247,232,218],[323,306,289,272,255]],
  wash: [[181,171,162,152,143],[219,207,196,184,173],[257,243,230,216,203],[304,288,272,256,240],[352,333,315,296,278]],
  quoteFromUnits: 100,
} as const;

export function airconPriceLabel(row: AirconPriceRow, locale: "en" | "ms" | "zh" = "en"): string {
  const currency = locale === "zh" ? "RM" : "RM";
  const amount = `${currency} ${row.amount.toLocaleString("en-MY")}`;
  if (row.priceKind === "range" && row.amountTo !== undefined) return `${amount}–${currency} ${row.amountTo.toLocaleString("en-MY")}`;
  if (row.priceKind === "from") return `From ${amount}`;
  if (row.priceKind === "annual") return `${amount} / year`;
  return amount;
}

export function getAirconPrice(service: AirconServiceKey, unit: AirconUnit, capacity: string): AirconPriceRow | undefined {
  return AIRCON_PRICE_ROWS.find((row) => row.service === service && row.unit === unit && row.capacity === capacity);
}

export function getAirconStartingPrice(service: AirconServiceKey, unit?: AirconUnit): AirconPriceRow | undefined {
  const rows = AIRCON_PRICE_ROWS.filter((row) => row.service === service && (!unit || row.unit === unit));
  return rows.sort((a, b) => a.amount - b.amount)[0];
}

export function getAirconCopperRate(capacity: string): number | undefined {
  return AIRCON_PRICE_ROWS.find((row) => row.service === "materials" && row.serviceLabel === "Copper pipe" && row.unitLabel === capacity)?.amount;
}

export function getAirconBulkPrice(unit: "wall" | "cassette", service: "normal" | "wash", capacityIndex: number, quantity: number): { price: number; discount: number; quoteRequired: boolean } {
  if (!Number.isInteger(quantity) || quantity < 1) return { price: 0, discount: 0, quoteRequired: true };
  const bulk = unit === "wall" ? AIRCON_BULK_WALL : AIRCON_BULK_CASSETTE;
  const tierIndex = unit === "wall"
    ? quantity < 5 ? 0 : quantity < 10 ? 1 : quantity < 20 ? 2 : quantity < 50 ? 3 : quantity < 100 ? 4 : 5
    : quantity < 5 ? -1 : quantity < 10 ? 0 : quantity < 20 ? 1 : quantity < 50 ? 2 : quantity < 100 ? 3 : 4;
  if (tierIndex < 0) return { price: 0, discount: 0, quoteRequired: true };
  const priceRows = bulk[service] as readonly (readonly number[])[];
  const discounts = bulk.discounts as readonly number[];
  const price = priceRows[capacityIndex]?.[tierIndex];
  const discount = discounts[tierIndex];
  if (price === undefined || discount === undefined) return { price: 0, discount: 0, quoteRequired: true };
  return { price, discount, quoteRequired: quantity >= bulk.quoteFromUnits };
}
