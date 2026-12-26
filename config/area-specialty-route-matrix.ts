/**
 * Approved, deliberately curated location-specialty routes.
 *
 * These are candidate local intents with their own useful scope. Variants that
 * would duplicate another service family stay on the parent area/service page.
 * Standalone-suburb routes are intentionally out of scope; only `areaPages`
 * consume this matrix.
 */
export const AREA_SPECIALTY_ROUTE_MATRIX = {
  plumbing: [
    "water-leakage-diagnosis-and-repair",
    "toilet-tap-and-sink-installation",
    "drain-unclogging-and-cleaning",
    "bathroom-plumbing-renovation",
    "kitchen-plumbing-renovation",
    "pipe-replacement-and-rerouting",
    "drainage-and-floor-trap-upgrade",
    "shower-and-rain-shower-installation",
    "renovation-plumbing-work",
  ],
  handyman: [
    "heavy-tv-wall-mounting",
    "furniture-assembly-ikea-taobao",
    "curtains-blinds-and-shelves-hanging",
  ],
  "water-heater": [
    "instant-water-heater-installation",
    "storage-tank-heater-installation",
    "water-heater-repair-and-descaling",
    "heat-pump-water-heater-install",
  ],
  "ceiling-fan": [
    "new-ceiling-fan-installation",
    "ceiling-fan-replacement",
  ],
  tiling: [
    "floor-tiling-installation",
    "wall-tiling-installation",
    "floor-tile-replacement-and-tile-hacking",
    "bathroom-tiling-and-waterproofing",
    "kitchen-backsplash-tiling",
    "tile-repair-and-re-grouting",
  ],
  flooring: [
    "spc-click-lock-flooring-install",
    "laminate-flooring-install",
    "luxury-vinyl-plank-lvp-install",
    "vinyl-flooring-installation",
  ],
  "epoxy-flooring": [
    "self-levelling-epoxy-floor",
    "flake-quartz-broadcast-epoxy",
    "heavy-duty-mortar-screed",
    "epoxy-floor-repair-and-recoating",
  ],
  "roof-repair": [
    "roof-leak-diagnosis-and-repair",
    "ridge-re-bedding-and-re-pointing",
    "gutter-cleaning-and-realignment",
    "full-torch-on-membrane-waterproofing",
  ],
  "kitchen-cabinet": [
    "quartz-granite-countertop",
  ],
  door: [
    "door-planing-and-adjustment",
    "door-replacement",
    "door-frame-repair-and-replacement",
    "bathroom-and-kitchen-pvc-door-replacement",
    "sliding-and-bi-fold-door-installation",
    "main-entrance-door-installation",
  ],
  "window-repair": [
    "window-seal-replacement",
    "window-handle-and-hinge-repair",
    "sliding-window-roller-replacement",
    "window-installation",
    "window-replacement",
    "window-grille-installation",
    "window-frame-repair-and-realignment",
    "louvre-and-top-hung-window-repair",
    "window-waterproofing-and-resealing",
  ],
  "glass-aluminium": [
    "frameless-shower-screen",
    "wall-mirror-installation",
    "glass-partition",
    "sliding-glass-door",
    "glass-railing-and-balustrade",
    "aluminium-composite-panel-cladding",
    "glass-repair-and-reglazing",
  ],
} as const satisfies Record<string, readonly string[]>;

export type AreaSpecialtyServiceSlug = keyof typeof AREA_SPECIALTY_ROUTE_MATRIX;

export const AREA_SPECIALTY_ROUTE_COUNT = Object.values(AREA_SPECIALTY_ROUTE_MATRIX)
  .reduce((total, slugs) => total + slugs.length, 0);
