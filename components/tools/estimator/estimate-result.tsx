"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  ClipboardList,
  Clock,
  Hammer,
  Info,
  MessageSquare,
  Package,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  Wrench
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { englishEstimatorT } from "@/lib/estimator/chrome-i18n";
import { formatMYR } from "@/lib/estimator/format";
import type { EstimateResult, Severity } from "@/lib/estimator/types";
import type { Translator } from "@/lib/i18n";

const severityStyles: Record<Severity, { key: string; className: string; icon: React.ReactNode }> = {
  routine: { key: "estimator.severity.routine", className: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: <ShieldCheck className="h-4 w-4" /> },
  soon: { key: "estimator.severity.soon", className: "bg-amber-50 text-amber-700 border-amber-200", icon: <CalendarClock className="h-4 w-4" /> },
  urgent: { key: "estimator.severity.urgent", className: "bg-orange-50 text-orange-700 border-orange-200", icon: <AlertTriangle className="h-4 w-4" /> },
  emergency: { key: "estimator.severity.emergency", className: "bg-rose-50 text-rose-700 border-rose-200", icon: <AlertTriangle className="h-4 w-4" /> }
};

export function EstimateResultPanel({
  result,
  toolName,
  summaryLines,
  onReset,
  onEdit,
  translator
}: {
  result: EstimateResult;
  toolName: string;
  summaryLines: string[];
  onReset: () => void;
  onEdit: () => void;
  /** Locale-aware translator. Falls back to English when the caller (the five deep tools) does not supply one. */
  translator?: Translator;
}) {
  const t = translator ?? englishEstimatorT;
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(() =>
    result.addOns.filter((addOn) => addOn.recommended).map((addOn) => addOn.id)
  );
  const [showBreakdown, setShowBreakdown] = useState(false);

  const addOnTotal = useMemo(
    () =>
      result.addOns
        .filter((addOn) => selectedAddOns.includes(addOn.id))
        .reduce((total, addOn) => total + addOn.price, 0),
    [result.addOns, selectedAddOns]
  );

  const grandTotal = result.price + addOnTotal;
  const grandLow = result.low + addOnTotal;
  const grandHigh = result.high + addOnTotal;

  const whatsappMessage = useMemo(() => {
    const chosen = result.addOns.filter((addOn) => selectedAddOns.includes(addOn.id));
    if (result.quoteOnly || result.hidePrice) {
      return [
        t("estimator.whatsapp.greeting", { tool: toolName }),
        "",
        t("estimator.whatsapp.myAnswers"),
        ...summaryLines.map((line) => `• ${line}`),
        ...result.breakdown.map((item) => `• ${item.label}: ${item.value}${item.note ? ` (${item.note})` : ""}`),
        "",
        result.quoteOnlyReason ?? result.assumptions?.join(" ") ?? "Please review these measurements and provide an assessment.",
        t("estimator.whatsapp.closing")
      ].join("\\n");
    }
    return [
      t("estimator.whatsapp.greeting", { tool: toolName }),
      "",
      t("estimator.whatsapp.myAnswers"),
      ...summaryLines.map((line) => `• ${line}`),
      "",
      t("estimator.whatsapp.estimateSection"),
      `• ${t("estimator.whatsapp.recommended", { value: result.recommendedService })}`,
      `• ${t("estimator.whatsapp.package", { value: result.packageName })}`,
      `• ${t("estimator.whatsapp.estimatedCost", { value: formatMYR(result.price) })}`,
      `• ${t("estimator.whatsapp.range", { low: formatMYR(result.low), high: formatMYR(result.high) })}`,
      `• ${t("estimator.whatsapp.time", { value: result.duration })}`,
      chosen.length
        ? `• ${t("estimator.whatsapp.addons", {
            value: chosen.map((addOn) => `${addOn.label} (${formatMYR(addOn.price)})`).join(", ")
          })}`
        : "",
      chosen.length ? `• ${t("estimator.whatsapp.totalAddons", { value: formatMYR(grandTotal) })}` : "",
      "",
      t("estimator.whatsapp.closing")
    ]
      .filter(Boolean)
      .join("\n");
  }, [grandTotal, result, selectedAddOns, summaryLines, t, toolName]);

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  const siteVisitMessage = result.quoteOnly || result.hidePrice
    ? `${t("estimator.whatsapp.siteVisitGreeting")}\n\n${summaryLines.map((line) => `• ${line}`).join("\n")}\n${result.breakdown.map((item) => `• ${item.label}: ${item.value}`).join("\n")}\n\n${result.quoteOnlyReason ?? result.assumptions?.join(" ") ?? "Please review these measurements and provide an assessment."}`
    : `${t("estimator.whatsapp.siteVisitGreeting")}\n\n${summaryLines.map((line) => `• ${line}`).join("\n")}\n\n${t(
        "estimator.whatsapp.siteVisitLine",
        { price: formatMYR(result.price), low: formatMYR(result.low), high: formatMYR(result.high), service: result.recommendedService }
      )}`;
  const siteVisitHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteVisitMessage)}`;

  const severity = result.severity ? severityStyles[result.severity] : null;

  // ── Send to Customer Feature ────────────────────────────────────────
  const [showSendPanel, setShowSendPanel] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  // Build detailed estimate message for customer
  const customerEstimateMessage = useMemo(() => {
    if (result.quoteOnly || result.hidePrice) {
      return [
        `${result.hidePrice ? "Aircon sizing assessment request" : "Quote request"}`,
        ...summaryLines.map((line) => `• ${line}`),
        ...result.breakdown.map((item) => `• ${item.label}: ${item.value}${item.note ? ` (${item.note})` : ""}`),
        result.quoteOnlyReason ?? result.assumptions?.join(" ") ?? "Please review these measurements and provide an assessment."
      ].join("\\n");
    }
    const chosen = result.addOns.filter((addOn) => selectedAddOns.includes(addOn.id));
    const date = new Date().toLocaleDateString('en-MY', { day: '2-digit', month: 'short', year: 'numeric' });
    
    const lines = [
      `📋 *ESTIMATE FOR: ${customerName || 'Customer'}*`,
      `📅 Date: ${date}`,
      `🏠 Service: ${result.recommendedService}`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `💰 *ESTIMATE SUMMARY*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      ``,
      `📐 *Your Answers:*`,
      ...summaryLines.map((line) => `   • ${line}`),
      ``,
      `📦 *Package:* ${result.packageName}`,
      `⏱️ *Estimated Time:* ${result.duration}`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━`,
      `💵 *PRICE BREAKDOWN*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      ...(result.showCostSplit === false ? [] : [
        `   Labour: ${formatMYR(result.labour)}`,
        `   Materials: ${formatMYR(result.materials)}`,
        `   ─────────────`,
      ]),
      `   Base Estimate: ${formatMYR(result.price)}`,
      `   Range: ${formatMYR(result.low)} – ${formatMYR(result.high)}`,
    ];

    if (chosen.length > 0) {
      lines.push(``);
      lines.push(`➕ *Add-ons:*`);
      chosen.forEach((addOn) => {
        lines.push(`   • ${addOn.label}: +${formatMYR(addOn.price)}`);
      });
      lines.push(`   ─────────────`);
      lines.push(`   *Add-ons Total: ${formatMYR(addOnTotal)}*`);
    }

    lines.push(``);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`✨ *TOTAL ESTIMATED COST: ${formatMYR(grandTotal)}*`);
    lines.push(`📊 *Range: ${formatMYR(grandLow)} – ${formatMYR(grandHigh)}*`);
    if (result.showCostSplit !== false) lines.push(`💡 *Note: Incl. labour & materials*`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(``);
    lines.push(`📝 *What's Included:*`);
    lines.push(`   ✓ Upfront fixed pricing`);
    lines.push(`   ✓ Background-verified team`);
    lines.push(`   ✓ Professional materials`);
    lines.push(`   ✓ Clean handover`);
    lines.push(`   ✓ Written warranty`);
    lines.push(``);
    lines.push(`⚠️ *Disclaimer:*`);
    lines.push(`This is an estimate. Final price confirmed`);
    lines.push(`after on-site inspection. T&Cs apply.`);
    lines.push(``);
    lines.push(`━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`📞 *Ready to book?*`);
    lines.push(`WhatsApp us: ${siteConfig.phoneDisplay}`);
    lines.push(`🌐 ${siteConfig.url}`);
    lines.push(``);
    lines.push(`_Generated by KL Servis Rumah Estimator_`);

    return lines.join("\n");
  }, [customerName, result, summaryLines, grandTotal, grandLow, grandHigh, selectedAddOns, addOnTotal]);

  const handleSendEstimate = () => {
    if (!customerPhone && !customerName) {
      alert(t("estimator.sendToCustomer.needContact"));
      return;
    }
    setMessageSent(true);
    trackEvent({
      action: "send_estimate_to_customer",
      category: "lead",
      label: toolName,
      value: grandTotal
    });
  };

  if (result.quoteOnly || result.hidePrice) {
    return (
      <section className="rounded-3xl border border-sky-100 bg-white p-6 shadow-[0_20px_60px_-25px_rgba(2,31,68,0.28)] sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-[11px] font-black uppercase tracking-widest text-[#075985]">
          <MessageSquare className="h-3.5 w-3.5" /> {t("estimator.form.requestQuote")}
        </span>
        <h3 className="mt-4 text-2xl font-black text-[#075985]">{result.recommendedService}</h3>
        <p className="mt-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold leading-relaxed text-orange-900">
          {result.quoteOnlyReason ?? result.assumptions?.join(" ") ?? "Please request an assessment."}
        </p>
        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
          <h4 className="text-sm font-black text-[#075985]">{t("estimator.whatsapp.myAnswers")}</h4>
          <ul className="mt-2 space-y-1 text-sm font-semibold text-slate-700">
            {summaryLines.map((line) => <li key={line}>• {line}</li>)}
            {result.breakdown.map((item) => <li key={item.label}>• {item.label}: {item.value}{item.note ? ` (${item.note})` : ""}</li>)}
          </ul>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-page={toolName} data-analytics-service={result.recommendedService}
            className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#128C7E]">
            <MessageSquare className="h-4 w-4" /> {t("estimator.form.requestQuote")}
          </a>
          <a href={`tel:${siteConfig.phone}`} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-[#075985]">
            <Phone className="h-4 w-4" /> {t("estimator.result.callLabel", { phone: siteConfig.phoneDisplay })}
          </a>
        </div>
        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={onEdit} className="text-sm font-bold text-[#075985]">{t("estimator.result.changeAnswers")}</button>
          <button type="button" onClick={onReset} className="text-sm font-bold text-slate-600">{t("estimator.common.startOver")}</button>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      {/* ── Headline estimate ─────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_20px_60px_-25px_rgba(2,31,68,0.28)]">
        <div className="relative bg-gradient-to-br from-[#075985] via-[#0369A1] to-[#0EA5E9] p-6 text-white sm:p-8">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-black uppercase tracking-widest backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> {t("estimator.result.instantEstimate")}
            </span>

            <p className="mt-5 text-sm font-bold uppercase tracking-widest text-sky-100">
              {t("estimator.result.estimatedTotal")}
            </p>
            <p className="mt-1 text-5xl font-black leading-none tracking-tight sm:text-6xl">
              {formatMYR(grandTotal)}
            </p>
            {/* Price clarity: the total is explicitly labelled as inclusive of labour + materials. */}
            {result.showCostSplit !== false && <p className="mt-2 text-xs font-black uppercase tracking-widest text-sky-200/90">
              {t("estimator.result.totalInclusive")}
            </p>}
            <p className="mt-3 text-sm font-bold text-sky-50">
              {t("estimator.result.rangeLabel", { low: formatMYR(grandLow), high: formatMYR(grandHigh) })}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {result.showCostSplit !== false && <>
                <Metric icon={<Hammer className="h-4 w-4" />} label={t("estimator.result.metricLabour")} value={formatMYR(result.labour)} />
                <Metric icon={<Package className="h-4 w-4" />} label={t("estimator.result.metricMaterials")} value={formatMYR(result.materials)} />
              </>}
              <Metric icon={<Clock className="h-4 w-4" />} label={t("estimator.result.metricTime")} value={result.duration} />
              <Metric icon={<BadgeCheck className="h-4 w-4" />} label={t("estimator.result.metricPackage")} value={result.packageName} />
            </div>
          </div>
        </div>

        {/* Disclaimer — always visible before booking */}
        <div className="border-b border-amber-100 bg-amber-50 px-6 py-4 sm:px-8">
          <p className="flex gap-2.5 text-xs font-bold leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("estimator.common.disclaimer")}</span>
          </p>
        </div>

        {/* Recommended service + CTAs */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest text-[#0EA5E9]">
              {t("estimator.result.recommendedService")}
            </span>
            {severity ? (
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-wide ${severity.className}`}>
                {severity.icon} {t(severity.key)}
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-2xl font-black leading-tight text-[#075985]">{result.recommendedService}</h3>
          {result.severityNote ? (
            <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600">{result.severityNote}</p>
          ) : null}
          <Link
            href={result.serviceHref}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-black text-[#0EA5E9] hover:text-[#075985]"
          >
            {t("estimator.result.viewService")} <ArrowRight className="h-4 w-4" />
          </Link>

          {result.quoteOnly && result.quoteOnlyReason ? (
            <p className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold leading-relaxed text-orange-900">
              {result.quoteOnlyReason}
            </p>
          ) : null}

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-page={toolName}
              data-analytics-service={result.recommendedService}
              onClick={() => {
                // The whatsapp_click itself is emitted once by ConversionTracker.
                trackEvent({ action: "estimator_book_now", category: "lead", label: toolName, value: grandTotal });
              }}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#128C7E]"
            >
              <MessageSquare className="h-4 w-4" /> {t("estimator.result.bookNow")}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-page={`${toolName}_whatsapp`}
              data-analytics-service={result.recommendedService}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-emerald-200 bg-white px-5 py-3.5 text-sm font-black text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50"
            >
              <MessageSquare className="h-4 w-4" /> {t("estimator.result.sendWhatsapp")}
            </a>
            <a
              href={siteVisitHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ action: "estimator_site_visit", category: "lead", label: toolName })}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-sky-200 bg-white px-5 py-3.5 text-sm font-black text-[#075985] transition hover:border-[#0EA5E9] hover:bg-sky-50"
            >
              <ClipboardList className="h-4 w-4" /> {t("estimator.result.requestSiteVisit")}
            </a>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={`tel:${siteConfig.phone}`}
              data-analytics-page={toolName}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#075985] transition hover:border-sky-300 hover:bg-sky-50"
            >
              <Phone className="h-4 w-4 text-[#0EA5E9]" /> {t("estimator.result.callLabel", { phone: siteConfig.phoneDisplay })}
            </a>
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#075985] transition hover:border-sky-300 hover:bg-sky-50"
            >
              <Wrench className="h-4 w-4 text-[#0EA5E9]" /> {t("estimator.result.changeAnswers")}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" /> {t("estimator.common.startOver")}
            </button>
          </div>
        </div>
      </div>

      {/* ── Diagnostic findings ───────────────────────────────────────── */}
      {result.findings?.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
          <h3 className="text-lg font-black text-[#075985]">{t("estimator.result.findingsTitle")}</h3>
          <ul className="mt-4 space-y-3">
            {result.findings.map((finding) => (
              <li key={finding.title} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-sm font-extrabold text-[#075985]">{finding.title}</p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-600">{finding.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ── Add-ons ───────────────────────────────────────────────────── */}
      {result.addOns.length ? (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-black text-[#075985]">{t("estimator.result.addonsTitle")}</h3>
            <span className="text-xs font-bold text-slate-500">{t("estimator.result.addonsHint")}</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {result.addOns.map((addOn) => {
              const active = selectedAddOns.includes(addOn.id);
              return (
                <button
                  key={addOn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedAddOns((current) =>
                      active ? current.filter((id) => id !== addOn.id) : [...current, addOn.id]
                    )
                  }
                  className={`flex min-h-16 items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${
                    active ? "border-[#0EA5E9] bg-sky-50" : "border-slate-200 bg-white hover:border-sky-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-[11px] font-black ${
                      active ? "border-[#0EA5E9] bg-[#0EA5E9] text-white" : "border-slate-300 bg-white text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#075985]">{addOn.label}</span>
                      <span className="text-sm font-black text-[#0EA5E9]">+{formatMYR(addOn.price)}</span>
                    </span>
                    {addOn.note ? (
                      <span className="mt-1 block text-xs font-semibold leading-snug text-slate-500">{addOn.note}</span>
                    ) : null}
                    {addOn.recommended ? (
                      <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-emerald-700">
                        {t("estimator.result.recommendedForYou")}
                      </span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
          {addOnTotal > 0 ? (
            <p className="mt-4 rounded-2xl bg-sky-50 p-4 text-sm font-black text-[#075985]">
              {t("estimator.result.addonsSelected", { amount: formatMYR(addOnTotal), total: formatMYR(grandTotal) })}
            </p>
          ) : null}
        </section>
      ) : null}

      {/* ── Breakdown ─────────────────────────────────────────────────── */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setShowBreakdown((value) => !value)}
          aria-expanded={showBreakdown}
          className="flex w-full items-center justify-between gap-3 p-6 text-left sm:p-7"
        >
          <span>
            <span className="block text-lg font-black text-[#075985]">{t("estimator.result.breakdownTitle")}</span>
            <span className="mt-1 block text-xs font-semibold text-slate-500">
              {t("estimator.result.breakdownSub")}
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-[#0EA5E9] transition-transform ${showBreakdown ? "rotate-180" : ""}`}
          />
        </button>
        {showBreakdown ? (
          <div className="border-t border-slate-100 px-6 pb-6 pt-5 sm:px-7">
            <ul className="space-y-3">
              {result.breakdown.map((row, index) => (
                <li key={`${row.label}-${index}`} className="border-b border-dashed border-slate-100 pb-3 last:border-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#075985]">{row.label}</span>
                    <span className="text-sm font-black text-[#0284C7]">{row.value}</span>
                  </div>
                  {row.note ? (
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-500">{row.note}</p>
                  ) : null}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-black uppercase tracking-wider text-[#075985]">
              {t("estimator.result.whatWeAssumed")}
            </h4>
            <ul className="mt-2 space-y-2">
              {result.assumptions.map((assumption) => (
                <li key={assumption} className="flex gap-2 text-xs font-semibold leading-relaxed text-slate-600">
                  <span aria-hidden="true" className="text-[#0EA5E9]">•</span>
                  {assumption}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs font-bold leading-relaxed text-slate-600">
              {t("estimator.common.disclaimer")}
            </p>
          </div>
        ) : null}
      </section>

      {/* ── Cross-sell & resources ────────────────────────────────────── */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
        <h3 className="text-lg font-black text-[#075985]">{t("estimator.result.nextStepsTitle")}</h3>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {result.related.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#0EA5E9] hover:bg-sky-50/40"
            >
              <span className="min-w-0">
                <span className="block text-sm font-extrabold text-[#075985]">{link.label}</span>
                {link.desc ? (
                  <span className="mt-0.5 block text-xs font-semibold text-slate-500">{link.desc}</span>
                ) : null}
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#0EA5E9] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        {result.maintenance?.length ? (
          <>
            <h4 className="mt-6 text-sm font-black uppercase tracking-wider text-[#075985]">
              {t("estimator.result.maintenanceTitle")}
            </h4>
            <ul className="mt-2 space-y-2">
              {result.maintenance.map((tip) => (
                <li key={tip} className="flex gap-2 text-xs font-semibold leading-relaxed text-slate-600">
                  <span aria-hidden="true" className="text-emerald-500">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {result.articles?.length ? (
          <>
            <h4 className="mt-6 text-sm font-black uppercase tracking-wider text-[#075985]">
              {t("estimator.result.relatedReading")}
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.articles.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:border-[#0EA5E9] hover:bg-sky-50 hover:text-[#075985]"
                >
                  {article.label}
                </Link>
              ))}
            </div>
          </>
        ) : null}
      </section>

      {/* ── Send Estimate to Customer (Business Owner Feature) ─────────── */}
      <section className="rounded-3xl border-2 border-violet-200 bg-gradient-to-br from-violet-50 to-white p-6 sm:p-7 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100">
              <Send className="h-6 w-6 text-violet-600" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#075985]">{t("estimator.sendToCustomer.title")}</h3>
              <p className="text-sm font-semibold text-slate-600">{t("estimator.sendToCustomer.subtitle")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowSendPanel(!showSendPanel)}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${
              showSendPanel ? "bg-slate-200 text-slate-700 hover:bg-slate-300" : "bg-violet-600 text-white hover:bg-violet-700"
            }`}
          >
            {showSendPanel ? t("estimator.sendToCustomer.close") : t("estimator.sendToCustomer.open")}
          </button>
        </div>

        {showSendPanel && (
          <div className="mt-6 space-y-5">
            {/* Customer Details */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  <User className="mr-2 inline h-4 w-4" />
                  {t("estimator.sendToCustomer.nameLabel")}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t("estimator.sendToCustomer.namePlaceholder")}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  <Phone className="mr-2 inline h-4 w-4" />
                  {t("estimator.sendToCustomer.phoneLabel")}
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={t("estimator.sendToCustomer.phonePlaceholder")}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
              </div>
            </div>

            {/* Preview Message */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                📝 {t("estimator.sendToCustomer.previewLabel")}
              </label>
              <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4">
                <pre className="whitespace-pre-wrap text-xs font-medium text-slate-700">{customerEstimateMessage}</pre>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${customerPhone ? customerPhone.replace(/\D/g, '') : ''}?text=${encodeURIComponent(customerEstimateMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendEstimate}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#128C7E] sm:flex-none"
              >
                <MessageSquare className="h-5 w-5" />
                {t("estimator.sendToCustomer.sendWhatsApp")}
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(customerEstimateMessage);
                  alert(t("estimator.sendToCustomer.copied"));
                }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                {t("estimator.sendToCustomer.copyMessage")}
              </button>
            </div>

            {messageSent && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
                <BadgeCheck className="h-5 w-5" />
                {t("estimator.sendToCustomer.ready")}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/12 p-3 backdrop-blur">
      <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-sky-100">
        {icon} {label}
      </span>
      <span className="mt-1.5 block text-sm font-black leading-tight text-white">{value}</span>
    </div>
  );
}
