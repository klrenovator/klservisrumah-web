import type { MessageDictionary } from "../../../i18n";

export const airconToolsEnDict: MessageDictionary = {
  "common": {
    "duration": "Confirm after site assessment",
    "package": "Aircon Service",
    "relatedService": "Aircon Service",
    "relatedServiceDesc": "See the full aircon service page",
    "relatedPrice": "Aircon Pricing Guide",
    "relatedPriceDesc": "Review the 2026 price list",
    "assumption": "Estimate only — the final quotation follows an on-site inspection.",
    "access": {
      "easy": "Easy access",
      "difficult": "Difficult access"
    }
  },
  "install": {
    "meta": { "name": "Aircon Installation Cost Calculator" },
    "unit": {
      "wall1": "Wall-Mounted 1.0–1.5 HP",
      "wall2": "Wall-Mounted 2.0–2.5 HP",
      "wall25": "Wall-Mounted 2.0–2.5 HP",
      "wall3": "Wall-Mounted 3.0–3.5 HP",
      "cassette": "Ceiling Cassette 1.0–1.5 HP"
    },
    "steps": {
      "unit": { "title": "Which unit are you installing?", "subtitle": "Pick the type and horsepower" },
      "extra": { "title": "Installation scope", "subtitle": "Confirm unit supply and material quantities in writing" }
    },
    "fields": {
      "unit": "Unit type",
      "copper": "Separately charged material (if required)",
      "access": "Access"
    },
    "breakdown": {
      "base": "Installation base",
      "baseNote": "Equipment supply and included material quantities are not specified; confirm in writing",
      "copper": "Extra copper",
      "copperNote": "separate published material rate; scope and quantity to be confirmed",
      "copperNone": "No extra copper"
    },
    "result": { "service": "Aircon Installation" }
  },
  "gas": {
    "meta": { "name": "Aircon Gas Top-Up Cost Calculator" },
    "steps": {
      "gas": { "title": "Which refrigerant?", "subtitle": "Check the nameplate on the outdoor unit" },
      "amount": { "title": "Enter measured PSI", "subtitle": "Use an on-site measured value after leak detection; leave at zero until confirmed" }
    },
    "fields": {
      "gas": "Refrigerant type",
      "psi": "PSI required",
      "leak": "Leak-detection fee"
    },
    "types": {
      "r22": "R22",
      "r410a": "R410A",
      "r32": "R32"
    },
    "leak": {
      "yes": "Yes",
      "no": "No"
    },
    "breakdown": {
      "gas": "Gas top-up",
      "leak": "Leak check",
      "leakNone": "Not included",
      "leakNote": "RM 120 per job, shown separately from refrigerant charges"
    },
    "result": { "service": "Aircon Gas Top-Up" }
  },
  "size": {
    "meta": { "name": "Aircon Size Calculator" },
    "steps": {
      "room": { "title": "About the room", "subtitle": "Area, ceiling and sun exposure" }
    },
    "fields": {
      "area": "Room area",
      "ceiling": "Ceiling height",
      "exposure": "Sun exposure"
    },
    "ceiling": {
      "standard": "Standard (9–10 ft)",
      "high": "High / double-volume"
    },
    "exposure": {
      "low": "Low (shaded)",
      "high": "High (west-facing / hot)"
    },
    "breakdown": {
      "area": "Room area",
      "btu": "Estimated cooling load",
      "hp": "Indicative band: {hp} — not a final equipment selection",
      "quote": "Outside the published wall-unit capacity bands; a site assessment is needed.",
      "method": "This is an illustrative cooling-load calculation from the inputs provided, not a formal heat-load assessment or equipment recommendation. Room construction, windows, orientation, ventilation, internal equipment and operating conditions can materially change requirements. Have a qualified technician assess the room before selecting equipment."
    },
    "result": { "service": "Aircon" }
  },
  "btu": {
    "meta": { "name": "Aircon BTU Calculator" },
    "steps": {
      "dims": { "title": "Room dimensions", "subtitle": "Length, width and occupancy" }
    },
    "fields": {
      "length": "Length",
      "width": "Width",
      "occupancy": "People in room"
    },
    "people": "people",
    "breakdown": {
      "area": "Floor area",
      "occupancy": "Occupancy",
      "btu": "Estimated cooling load"
    },
    "result": { "service": "Aircon" }
  },
  "elec": {
    "meta": { "name": "Aircon Electricity Cost Calculator" },
    "steps": {
      "usage": { "title": "Usage", "subtitle": "Horsepower and daily hours" }
    },
    "fields": {
      "hp": "Horsepower",
      "inputKw": "Rated input power from the unit label",
      "hours": "Hours per day",
      "tariff": "Electricity tariff"
    },
    "breakdown": {
      "usage": "Daily usage",
      "monthly": "Est. monthly cost",
      "note": "at RM {tariff}/kWh — estimate only"
    },
    "result": { "service": "Aircon" }
  },
  "save": {
    "meta": { "name": "Inverter Aircon Savings Calculator" },
    "steps": {
      "usage": { "title": "Usage", "subtitle": "Horsepower and daily hours" }
    },
    "fields": {
      "hp": "Horsepower",
      "inputKw": "Rated input power from the unit label",
      "hours": "Hours per day",
      "tariff": "Electricity tariff"
    },
    "breakdown": {
      "saving": "Inverter saving assumption",
      "pct": "Illustrative 35% assumption — not guaranteed",
      "monthly": "Est. monthly saving",
      "note": "at RM {tariff}/kWh — estimate only"
    },
    "result": { "service": "Aircon" }
  },
  "pick": {
    "meta": { "name": "Which Aircon Service Do I Need?" },
    "steps": {
      "symptoms": { "title": "What do you see?", "subtitle": "Select all that apply" }
    },
    "fields": { "symptoms": "Symptoms" },
    "symptoms": {
      "not-cold": "Not cold / warm air",
      "leaking": "Water leaking",
      "noise": "Making noise",
      "smell": "Bad smell",
      "weak": "Weak airflow",
      "not-on": "Not turning on",
      "ice": "Ice forming"
    },
    "breakdown": {
      "symptoms": "Symptoms",
      "service": "Recommended service",
      "inspection": "Diagnosis / inspection before treatment"
    },
    "findings": { "detail": "Symptoms do not confirm a refrigerant leak or another specific fault. Inspect and diagnose first; gas is charged by measured PSI only after a leak check." }
  }
};
