import type { MessageDictionary } from "../../../i18n";
export const glassReplacementCalculatorEnDict: MessageDictionary = {
  "meta": {
    "name": "Glass Replacement Quote Request",
    "resultLabel": "Quote required",
    "service": "Glass Replacement"
  },
  "steps": {
    "dimensions": {
      "title": "Dimensions",
      "subtitle": "Enter length and width"
    },
    "area": {
      "title": "Area",
      "subtitle": "How big is the area?"
    },
    "quantity": {
      "title": "Quantity details",
      "subtitle": "Choose size and waste"
    },
    "size": {
      "title": "How big is it?",
      "subtitle": "Enter dimensions"
    },
    "options": {
      "title": "Material & condition",
      "subtitle": "Pick material grade"
    },
    "condition": {
      "title": "Condition",
      "subtitle": "Surface condition"
    },
    "access": {
      "title": "Access & timing",
      "subtitle": "Site access"
    },
    "symptoms": {
      "title": "What do you see?",
      "subtitle": "Select all that apply"
    },
    "location": {
      "title": "Where is it?",
      "subtitle": "Location"
    }
  },
  "fields": {
    "length": {
      "label": "Length"
    },
    "width": {
      "label": "Width"
    },
    "height": {
      "label": "Height"
    },
    "roofSlope": {
      "label": "Roof slope"
    },
    "quantity": {
      "label": "Quantity"
    },
    "tileSize": {
      "label": "Tile size"
    },
    "coats": {
      "label": "Coats"
    },
    "waste": {
      "label": "Waste allowance"
    },
    "socketsPerWall": {
      "label": "Sockets per wall"
    },
    "material": {
      "label": "Material grade"
    },
    "condition": {
      "label": "Condition"
    },
    "access": {
      "label": "Access"
    },
    "urgency": {
      "label": "Urgency"
    },
    "severity": {
      "label": "Severity"
    },
    "symptoms": {
      "label": "Symptoms"
    },
    "location": {
      "label": "Location"
    }
  },
  "slope": {
    "flat": {
      "label": "Flat (no slope)",
      "hint": "Slope ×1.0"
    },
    "low": {
      "label": "Low slope",
      "hint": "×1.1"
    },
    "medium": {
      "label": "Medium slope",
      "hint": "×1.15"
    },
    "steep": {
      "label": "Steep slope",
      "hint": "×1.3"
    }
  },
  "conditions": {
    "excellent": {
      "label": "Excellent",
      "hint": "No prep"
    },
    "good": {
      "label": "Good",
      "hint": "Minor prep"
    },
    "poor": {
      "label": "Poor",
      "hint": "Heavy prep"
    },
    "worn": {
      "label": "Worn",
      "hint": ""
    },
    "damaged": {
      "label": "Damaged",
      "hint": ""
    }
  },
  "access": {
    "easy": {
      "label": "Easy access",
      "hint": ""
    },
    "difficult": {
      "label": "Difficult access",
      "hint": ""
    }
  },
  "urgency": {
    "standard": {
      "label": "Standard",
      "hint": ""
    },
    "urgent": {
      "label": "Urgent",
      "hint": ""
    }
  },
  "severity": {
    "minor": {
      "label": "Minor"
    },
    "moderate": {
      "label": "Moderate"
    },
    "severe": {
      "label": "Severe"
    },
    "emergency": {
      "label": "Emergency"
    }
  },
  "materials": {
    "economy": {
      "label": "Economy",
      "hint": "Budget"
    },
    "standard": {
      "label": "Standard",
      "hint": "Most popular"
    },
    "premium": {
      "label": "Premium",
      "hint": "Best quality"
    }
  },
  "symptoms": {
    "leak": {
      "label": "Visible leak",
      "hint": "Water dripping"
    },
    "lowPressure": {
      "label": "Low pressure",
      "hint": "Weak flow"
    },
    "noise": {
      "label": "Pipe noise",
      "hint": "Banging"
    },
    "stain": {
      "label": "Water stain",
      "hint": "Brown mark"
    },
    "mould": {
      "label": "Mould"
    },
    "burst": {
      "label": "Burst pipe"
    }
  },
  "locations": {
    "bathroom": {
      "label": "Bathroom"
    },
    "kitchen": {
      "label": "Kitchen"
    },
    "ceiling": {
      "label": "Ceiling"
    },
    "outdoor": {
      "label": "Outdoor"
    }
  },
  "severityNote": {
    "routine": "Routine — can be scheduled",
    "soon": "Soon — within a week",
    "urgent": "Urgent — 24-48h",
    "emergency": "Emergency — same day"
  },
  "breakdown": {
    "dimensions": "Dimensions",
    "area": "Area",
    "quantity": "Quantity needed",
    "qty": "Quantity",
    "material": "Material",
    "totalArea": "Total area",
    "estimated": "Estimated from inputs",
    "severity": "Severity",
    "symptoms": "Symptoms",
    "none": "None selected"
  },
  "packages": {
    "standard": "Standard Package"
  },
  "durations": {
    "halfDay": "Half day",
    "oneDay": "1 working day",
    "twoDays": "1–2 working days",
    "threeToFive": "3–5 working days",
    "oneTwoDays": "1–2 working days",
    "twoThreeDays": "2–3 working days",
    "fourFiveDays": "4–5 working days",
    "oneWeek": "About 1 week",
    "oneTwoWeeks": "1–2 weeks",
    "weeks": "About {n} weeks"
  },
  "related": {
    "service": {
      "label": "Related Service",
      "desc": "See service page"
    },
    "allTools": {
      "label": "All Free Tools",
      "desc": "Browse all calculators"
    }
  },
  "assumptions": {
    "measured": "Based on measurements you entered. Final price confirmed on site.",
    "inspection": "Diagnosis based on symptoms. Site inspection confirms final scope."
  },
  "findings": {
    "generic": "Possible related issue",
    "inspectionTitle": "Inspection recommended",
    "inspectionDetail": "We recommend on-site inspection."
  },
  "quoteOnly": {
    "fields": { "thickness": "Thickness", "glassType": "Glass type" },
    "reason": "Send pane measurements and photos to our team via WhatsApp. We will confirm the quote after reviewing glass type, thickness, frame condition and access.",
    "pending": "Quote details pending review"
  },
  "glassTypes": {
    "clear": { "label": "Clear" },
    "tinted": { "label": "Tinted" },
    "frosted": { "label": "Frosted" },
    "tempered": { "label": "Tempered" },
    "unknown": { "label": "Not sure" }
  },
};
