/**
 * Navigation-only parent map for existing location destinations.
 *
 * These clusters organize navigation and breadcrumbs; they do not change any
 * stored location/state values, assert municipal boundaries, or imply that a
 * physical office exists in each area. Service is provided across the listed
 * coverage; exact-address details are used to coordinate dispatch and access.
 * Flat public URL patterns remain unchanged.
 *
 * Most relationships follow the existing candidate parent-area inventory.
 * A few obvious catchment groupings (Putrajaya/Cyberjaya/Dengkil, Ampang/Hulu
 * Kelang, Kajang/Semenyih, Seri Kembangan/Balakong, Rawang/Kundang) are grouped
 * here as navigation clusters only; source location records are not rewritten.
 */
export const AREA_PARENT_BY_SLUG: Record<string, string> = {
  "kuala-lumpur": "kuala-lumpur",
  "petaling-jaya": "petaling-jaya",
  "subang-jaya": "subang-jaya",
  puchong: "puchong",
  "shah-alam": "shah-alam",
  klang: "klang",
  cheras: "kuala-lumpur",
  ampang: "ampang",
  kajang: "kajang",
  "mont-kiara": "kuala-lumpur",
  bangsar: "kuala-lumpur",
  damansara: "petaling-jaya",
  kepong: "kuala-lumpur",
  setapak: "kuala-lumpur",
  "sri-petaling": "kuala-lumpur",
  "kota-damansara": "petaling-jaya",
  "ara-damansara": "petaling-jaya",
  sunway: "subang-jaya",
  usj: "subang-jaya",
  putrajaya: "putrajaya",
  cyberjaya: "putrajaya",
  "wangsa-maju": "kuala-lumpur",
  "bukit-jalil": "kuala-lumpur",
  "desa-parkcity": "kuala-lumpur",
  "taman-melawati": "ampang",
  "bandar-utama": "petaling-jaya",
  ss2: "petaling-jaya",
  "setia-alam": "shah-alam",
  "kota-kemuning": "shah-alam",
  "batu-caves": "batu-caves",
  selayang: "batu-caves",
  rawang: "rawang",
  "sungai-buloh": "sungai-buloh",
  semenyih: "kajang",
  "seri-kembangan": "seri-kembangan",
  "pandan-indah": "ampang",
  sentul: "kuala-lumpur",
};

/** Independently retained suburb routes, grouped under a nearby existing hub. */
export const STANDALONE_SUBURB_PARENT_BY_SLUG: Record<string, string | null> = {
  "hulu-kelang": "ampang",
  "port-klang": "klang",
  "bukit-tinggi": "klang",
  meru: "klang",
  "bukit-jelutong": "shah-alam",
  glenmarie: "shah-alam",
  kundang: "rawang",
  balakong: "seri-kembangan",
  "bandar-puteri": "puchong",
  dengkil: "putrajaya",
  selangor: null,
  "bandar-botanic": "klang",
  "kampung-baru": "kuala-lumpur",
  "kampung-pandan": "kuala-lumpur",
  "kampung-datuk-keramat": "kuala-lumpur",
};

/** Existing area-hub roots used as parent headings in navigation. */
export const LOCATION_HIERARCHY_ROOTS = [
  "kuala-lumpur",
  "petaling-jaya",
  "subang-jaya",
  "puchong",
  "shah-alam",
  "klang",
  "ampang",
  "kajang",
  "putrajaya",
  "batu-caves",
  "rawang",
  "seri-kembangan",
  "sungai-buloh",
] as const;
