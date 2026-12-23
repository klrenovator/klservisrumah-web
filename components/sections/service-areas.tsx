"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { useTranslations } from "@/hooks/use-translations";
import { useLang } from "@/context/lang-context";
import { getLocationHierarchy } from "@/lib/location-hierarchy";
import { locationHubPath } from "@/lib/location-localized-routes";

export function ServiceAreas() {
  const t = useTranslations();
  const { lang } = useLang();
  const hierarchy = getLocationHierarchy(lang);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-[#E0F2FE]/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0EA5E9]">
            {t("home.serviceAreas.heading")}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#075985] sm:text-4xl">
            {t("home.serviceAreas.heading")}
          </h2>
          <p className="text-base leading-relaxed text-[#475569]">
            {t("home.serviceAreas.subheading")}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hierarchy.map((parent) => (
            <section key={parent.slug} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <Link href={locationHubPath(parent.slug, lang)} className="flex items-center justify-between gap-3 text-base font-extrabold text-[#075985] hover:text-sky-700">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#0EA5E9]" />{parent.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              {parent.children.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {parent.children.map((child) => (
                    <li key={child.slug}>
                      <Link href={locationHubPath(child.slug, lang)} className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 hover:text-sky-700">
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-3xl border border-slate-100 bg-[#F8FAFC] p-6 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-[#075985]">{t("home.serviceAreas.notListedTitle")}</span>
            <p className="text-xs font-semibold text-[#475569]">{t("home.serviceAreas.notListedDesc")}</p>
          </div>
          <a
            href={getWhatsAppLink({ location: "KL & Selangor", lang })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#0EA5E9] px-5 py-3 text-xs font-bold text-white shadow-3xs transition-all duration-200 hover:bg-[#075985]"
          >
            {t("home.serviceAreas.askDispatch")}
          </a>
        </div>
      </div>
    </section>
  );
}
