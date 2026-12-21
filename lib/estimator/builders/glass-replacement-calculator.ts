import type { Answers, EstimateResult, EstimatorSpec } from "../types";
import { num, type Translator } from "./shared";

/**
 * Glass replacement is quote-only: dimensions help the team assess the pane,
 * but glass type, thickness, frame condition and access prevent a reliable
 * customer-facing price from being calculated without review.
 */
export function buildGlassReplacementCalculatorSpec(t: Translator): EstimatorSpec {
  return {
    slug: "glass-replacement-calculator",
    name: t("meta.name"),
    serviceSlug: "window-repair",
    defaults: {
      length: 12,
      width: 10,
      thickness: 5,
      glassType: "clear",
      condition: "damaged",
      access: "easy"
    },
    steps: [
      {
        id: "size",
        title: t("steps.size.title"),
        subtitle: t("steps.size.subtitle"),
        icon: "📐",
        fields: [
          { id: "length", kind: "number", label: t("fields.length.label"), min: 1, max: 500, defaultValue: 12, suffix: "ft" },
          { id: "width", kind: "number", label: t("fields.width.label"), min: 1, max: 500, defaultValue: 10, suffix: "ft" },
          { id: "thickness", kind: "number", label: t("quoteOnly.fields.thickness"), min: 1, max: 100, defaultValue: 5, suffix: "mm" },
          {
            id: "glassType",
            kind: "select",
            label: t("quoteOnly.fields.glassType"),
            choices: [
              { value: "clear", label: t("glassTypes.clear.label") },
              { value: "tinted", label: t("glassTypes.tinted.label") },
              { value: "frosted", label: t("glassTypes.frosted.label") },
              { value: "tempered", label: t("glassTypes.tempered.label") },
              { value: "unknown", label: t("glassTypes.unknown.label") }
            ]
          }
        ]
      },
      {
        id: "condition",
        title: t("steps.condition.title"),
        subtitle: t("steps.condition.subtitle"),
        icon: "🔎",
        fields: [
          {
            id: "condition",
            kind: "select",
            label: t("fields.condition.label"),
            choices: [
              { value: "good", label: t("conditions.good.label") },
              { value: "worn", label: t("conditions.worn.label") },
              { value: "damaged", label: t("conditions.damaged.label") }
            ]
          },
          {
            id: "access",
            kind: "select",
            label: t("fields.access.label"),
            choices: [
              { value: "easy", label: t("access.easy.label") },
              { value: "difficult", label: t("access.difficult.label") }
            ]
          }
        ]
      }
    ],
    compute: (answers: Answers): EstimateResult => {
      const length = num(answers.length, 12);
      const width = num(answers.width, 10);
      const thickness = num(answers.thickness, 5);
      return {
        price: 0,
        low: 0,
        high: 0,
        labour: 0,
        materials: 0,
        duration: t("quoteOnly.pending"),
        recommendedService: t("meta.service"),
        packageName: t("packages.standard"),
        serviceHref: "/services/window-repair",
        quoteOnly: true,
        quoteOnlyReason: t("quoteOnly.reason"),
        breakdown: [
          { label: t("breakdown.dimensions"), value: `${length} × ${width} ft`, note: `${length * width} sq ft (measurement only)` },
          { label: t("quoteOnly.fields.thickness"), value: `${thickness} mm`, note: t(`glassTypes.${String(answers.glassType ?? "unknown")}.label`) },
          { label: t("fields.condition.label"), value: t(`conditions.${String(answers.condition ?? "damaged")}.label`), note: t(`access.${String(answers.access ?? "easy")}.label`) }
        ],
        addOns: [],
        related: [
          { label: t("related.service.label"), href: "/services/window-repair", desc: t("related.service.desc") },
          { label: t("related.allTools.label"), href: "/tools", desc: t("related.allTools.desc") }
        ],
        assumptions: [t("quoteOnly.reason")],
        articles: []
      };
    }
  };
}
