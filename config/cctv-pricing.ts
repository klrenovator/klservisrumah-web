/**
 * Single source of customer-facing CCTV rates. Keep pricing decisions here;
 * UI, quote calculations, metadata, and tests should import this module.
 * Prices are MYR (RM). Package model/stock details are confirmed in the quote.
 */
export const CCTV_PRICING = {
  currency: "MYR",
  ipPackages: {
    hikvision: {
      "2mp": { 1: 1590, 4: 2990, 6: 4190, 8: 5390 },
      "4mp": { 1: 1790, 4: 3690, 6: 5190, 8: 6690 },
      "8mp": { 1: 2290, 4: 4990, 6: 6990, 8: 8990 },
    },
    brandAdjustments: {
      hikvision: { 4: 0, 6: 0, 8: 0 },
      dahua: { 4: -50, 6: -70, 8: -100 },
      uniview: { 4: 100, 6: 150, 8: 200 },
      tiandy: { 4: -150, 6: -200, 8: -250 },
      "tp-link-vigi": { 4: -100, 6: -150, 8: -200 },
    },
  },
  wirelessPackages: { 1: 450, 2: 800, 4: 1450, 6: 2100, 8: 2750 },
  labour: {
    wiredExistingCablePerCamera: 250,
    wiredNewInstallationPerCamera: 350,
    wirelessMountingPerCamera: 250,
    wirelessMountingAndSetupPerCamera: 290,
    nvrInstallationAndConfiguration: 250,
    completeSystemTesting: 150,
    relocationPerCameraFrom: 450,
    highCeilingPerCamera: { min: 300, max: 500 },
  },
  accessories: {
    poeSwitch8PortGigabit: 450,
    poeSwitch16PortGigabit: 750,
    nvr4Channel: 450,
    nvr8Channel: 750,
    nvr16Channel: 1250,
    upsFrom: 450,
    junctionBoxEach: 35,
    cameraBracketEach: 50,
    networkCabinetFrom: 250,
    surgeProtectorFrom: 120,
    extraPowerSupplyFrom: 80,
    usbMouseEach: 35,
  },
  hdd: { 1: 350, 2: 500, 4: 750, 6: 1050, 8: 1350 },
  monitors: { 19.5: 350, 21.5: 450, 24: 550, 27: 750 },
  cabling: { includedMetresPerCamera: 20, cat6PerExtraMetre: 10, copperOnly: true },
  pvc: {
    minimumPerJob: 80,
    perMetre: { "12x8": 5, "16x16": 6, "20x10": 6, "25x16": 8, "39x19": 12, "40x25": 15 },
  },
  hacking: { minimumPerJob: 300, perMetre: 35 },
  mobileSetup: { firstDevice: 0, eachAdditionalDevice: 40, minDevices: 1, maxDevices: 20 },
  repair: {
    troubleshooting: 220,
    nvrDvrConfiguration: 250,
    cameraInspection: 180,
    cameraReplacementLabour: 150,
    hddReplacementLabour: 120,
    systemCleaningFrom: 250,
    maintenance4Cameras: 350,
    maintenance8Cameras: 550,
  },
  quantities: { min: 1, max: 20 },
  resolutions: ["2mp", "4mp", "8mp"] as const,
  brands: {
    wired: ["hikvision", "dahua", "uniview", "tiandy", "tp-link-vigi"] as const,
    wireless: ["tp-link-tapo", "imou", "ezviz", "reolink"] as const,
  },
} as const;

export type CctvSystem = "ip" | "analog" | "wireless";
export type CctvResolution = (typeof CCTV_PRICING.resolutions)[number];
export type CctvBrand = (typeof CCTV_PRICING.brands.wired)[number] | (typeof CCTV_PRICING.brands.wireless)[number];

export function cctvPackagePrice(input: {
  system: CctvSystem;
  brand: string;
  resolution: string;
  cameras: number;
}): { amount: number; package: "ip" | "wireless" } | { amount: null; reason: string } {
  const { system, brand, resolution, cameras } = input;
  if (!Number.isInteger(cameras) || cameras < CCTV_PRICING.quantities.min || cameras > CCTV_PRICING.quantities.max) {
    return { amount: null, reason: "Camera quantity must be between 1 and 20." };
  }
  if (system === "analog") return { amount: null, reason: "Analog HD systems require a custom quotation; IP package prices do not apply." };
  if (system === "wireless") {
    const amount = CCTV_PRICING.wirelessPackages[cameras as keyof typeof CCTV_PRICING.wirelessPackages];
    return typeof amount === "number"
      ? { amount, package: "wireless" }
      : { amount: null, reason: "Custom quotation required — our technical team will review your selected configuration." };
  }

  const base = CCTV_PRICING.ipPackages.hikvision[resolution as CctvResolution]?.[cameras as 1 | 4 | 6 | 8];
  if (typeof base !== "number") {
    return { amount: null, reason: "Custom quotation required — this camera count and resolution do not have an approved fixed package price." };
  }
  if (brand === "hikvision") return { amount: base, package: "ip" };
  if (cameras === 1) {
    return { amount: null, reason: "Custom quotation required — the selected brand has no approved 1-camera price adjustment." };
  }
  const adjustment = CCTV_PRICING.ipPackages.brandAdjustments[brand as keyof typeof CCTV_PRICING.ipPackages.brandAdjustments]?.[cameras as 4 | 6 | 8];
  return typeof adjustment === "number"
    ? { amount: base + adjustment, package: "ip" }
    : { amount: null, reason: "Custom quotation required — price depends on available equipment and compatibility." };
}

export function cctvHddAdditionalCharge(input: { packageIncluded: boolean; includedCapacity: number; selectedCapacity: number }): number {
  const { packageIncluded, includedCapacity, selectedCapacity } = input;
  const selected = selectedCapacity || (packageIncluded ? includedCapacity : 0);
  const selectedPrice = selected in CCTV_PRICING.hdd ? CCTV_PRICING.hdd[selected as keyof typeof CCTV_PRICING.hdd] : 0;
  if (!packageIncluded || includedCapacity <= 0) return selectedPrice;
  const includedPrice = includedCapacity in CCTV_PRICING.hdd ? CCTV_PRICING.hdd[includedCapacity as keyof typeof CCTV_PRICING.hdd] : 0;
  return Math.max(0, selectedPrice - includedPrice);
}

export function cctvHackingCharge(metres: number): number {
  if (!Number.isFinite(metres) || metres <= 0) return 0;
  return Math.max(CCTV_PRICING.hacking.minimumPerJob, Math.ceil(metres * CCTV_PRICING.hacking.perMetre));
}

export function cctvExtraCableCharge(extraMetres: number): number {
  if (!Number.isFinite(extraMetres) || extraMetres <= 0) return 0;
  return Math.ceil(extraMetres * CCTV_PRICING.cabling.cat6PerExtraMetre);
}

export function cctvPvcCharge(size: keyof typeof CCTV_PRICING.pvc.perMetre, extraMetres: number): number {
  if (!Number.isFinite(extraMetres) || extraMetres <= 0) return 0;
  return Math.max(CCTV_PRICING.pvc.minimumPerJob, Math.ceil(extraMetres * CCTV_PRICING.pvc.perMetre[size]));
}

export function cctvMobileSetupCharge(devices: number): number {
  const safeCount = Math.min(CCTV_PRICING.mobileSetup.maxDevices, Math.max(CCTV_PRICING.mobileSetup.minDevices, Math.floor(devices || 1)));
  return Math.max(0, safeCount - 1) * CCTV_PRICING.mobileSetup.eachAdditionalDevice;
}

export function suggestedCctvHdd(system: string, resolution: string, cameras: number): keyof typeof CCTV_PRICING.hdd {
  if (system === "wireless") return 0 as keyof typeof CCTV_PRICING.hdd;
  const mp = resolution === "2mp" ? 2 : resolution === "8mp" ? 8 : 4;
  if (mp === 2 && cameras === 4) return 1;
  if (mp === 2 && cameras >= 6 && cameras <= 8) return 2;
  if (mp === 4 && cameras === 4) return 2;
  if (mp === 4 && cameras === 6) return 2;
  if (mp === 4 && cameras === 8) return 4;
  if (mp === 8 && cameras === 4) return 4;
  if (mp === 8 && cameras === 6) return 4;
  if (mp === 8 && cameras === 8) return 6;
  return 1;
}
