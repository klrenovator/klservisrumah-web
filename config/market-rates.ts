export type MarketRateItem = {
  serviceSlug: "painting" | "plumbing" | "ceiling" | "waterproofing" | "handyman" | "aircon";
  label: string;
  publishedRate: string;
  marketRange: string;
  pricingUnit: string;
  validationNote: string;
  lastReviewed: string;
};

export const marketRateBaseline: MarketRateItem[] = [
{
    serviceSlug: "painting",
    label: "Interior room painting",
    publishedRate: "From RM 650 / room",
    marketRange: "RM 300–RM 900 / room or RM 1.50–RM 6.80 / sq ft",
    pricingUnit: "room / sq ft",
    validationNote: `Final quote depends on wall repair, ceiling height, paint grade, and protection scope.`,
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "painting",
    label: "Exterior house painting",
    publishedRate: "From RM 2,200",
    marketRange: "RM 2.50–RM 6.00 / sq ft depending on access and paint system",
    pricingUnit: "job / sq ft",
    validationNote: "Starts at small terrace or limited facade scope; full landed homes require measured quotation.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "plumbing",
    label: "Minor plumbing repair",
    publishedRate: "From RM 380",
    marketRange: "RM 80–RM 500 depending on repair complexity",
    pricingUnit: "task",
    validationNote: "Within the usual local range for tap, valve, sink, minor pipe, and troubleshooting tasks.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "plumbing",
    label: "Drain unclogging",
    publishedRate: "From RM 380",
    marketRange: "RM 380–RM 700 depending on blockage depth and clearing method",
    pricingUnit: "task",
    validationNote: "The published drain-unclogging minimum is RM 380; higher bands reflect deeper blockages and jetting or main-line work.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "ceiling",
    label: "Plaster ceiling repair",
    publishedRate: "From RM 450",
    marketRange: "RM 180–RM 1,500+ depending on board and frame damage",
    pricingUnit: "task / area",
    validationNote: "Small patch repairs start at standard callout scope; larger replacement priced by measured area.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "ceiling",
    label: "Plaster ceiling installation",
    publishedRate: "From RM 14 / sq ft",
    marketRange: "RM 6–RM 15 / sq ft depending on design",
    pricingUnit: "sq ft",
    validationNote: "The listed starting rate is RM 14 / sq ft. ",
    lastReviewed: "2026-12-06"
  },
{
    serviceSlug: "waterproofing",
    label: "PU injection grouting",
    publishedRate: "From RM 380 / point",
    marketRange: "RM 80–RM 250 / point for residential slab leaks; RM 120–RM 300 / point for deep structures",
    pricingUnit: "injection point",
    validationNote: "Final amount depends on the diagnosed scope and injection-point count.",
    lastReviewed: "2026-12-06"
  },
{
    serviceSlug: "waterproofing",
    label: "Bathroom / wet-area waterproofing",
    publishedRate: "From RM 1,000",
    marketRange: "RM 1,000–RM 3,500 no-hack or RM 4,500–RM 9,000 with hacking",
    pricingUnit: "bathroom / area",
    validationNote: "Starting point is for limited treatment; full hacking and retile scope needs site quotation.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "handyman",
    label: "General handyman task",
    publishedRate: "From RM 280",
    marketRange: "RM 40–RM 180 / hour or RM 60–RM 300 per common task",
    pricingUnit: "task",
    validationNote: "Fair entry point for small installation, curtain, shelf, or lock adjustment jobs.",
    lastReviewed: "2026-07-25"
  },
{
    serviceSlug: "handyman",
    label: "TV wall mounting",
    publishedRate: "From RM 280",
    marketRange: "RM 150–RM 500 depending on TV size, bracket, and wall material",
    pricingUnit: "task",
    validationNote: "The RM 280 handyman rate is the listed starting price; full-motion mounts and concealed wiring need scope confirmation.",
    lastReviewed: "2026-12-06"
  }

];

export function getMarketRatesForService(serviceSlug: MarketRateItem["serviceSlug"]) {
  return marketRateBaseline.filter((item) => item.serviceSlug === serviceSlug);
}
