import React from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { GenericContentPage } from "@/config/content-data";
import { servicesData } from "@/config/services-data";
import type { Locale } from "@/lib/i18n";
import { getServerTranslator } from "@/lib/i18n-server";
import { localizeContentBody } from "@/lib/content-body-i18n";
import { getArticleSchema, getFAQSchema } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { LocaleTreeLinks } from "@/components/sections/locale-tree-links";
import { NapContactStrip } from "@/components/content/nap-contact-strip";

const SCOPE_NOTE: Record<"ms" | "zh", string> = {
  ms: "Senarai harga tidak menyatakan sama ada unit dibekalkan atau kuantiti bahan standard yang termasuk. Minta sebut harga bertulis yang mengesahkan bekalan unit, bahan, kuantiti dan skop sebelum kerja bermula.",
  zh: "价格表未说明是否供应空调设备，也未注明标准包含材料的数量。开工前请索取书面报价，确认设备供应、材料、数量和施工范围。",
};

export function LocaleServiceClusterPage({ page, locale }: { page: GenericContentPage; locale: "ms" | "zh" }) {
  const service = page.relatedServiceSlug ? servicesData[page.relatedServiceSlug] : undefined;
  if (!service) throw new Error(`Missing related service for cluster page ${page.slug}`);
  const copy = page.i18n?.[locale];
  if (!copy?.title || !copy.intro) throw new Error(`Missing ${locale} translation for cluster page ${page.slug}`);

  const t = getServerTranslator(locale);
  const path = `/${locale}/services/${service.slug}/${page.slug}`;
  const servicePath = `/${locale}/services/${service.slug}`;
  const body = localizeContentBody(page, locale, copy.title);
  const articleSchema = getArticleSchema({ title: copy.title, slug: page.slug, excerpt: copy.intro, path, category: copy.category ?? "Panduan Perkhidmatan" });
  const faqSchema = getFAQSchema(body.faqs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Breadcrumbs
        ariaLabel={t("breadcrumbs.navAria")}
        items={[
          { name: t("breadcrumbs.home"), href: "/" },
          { name: t("breadcrumbs.services"), href: `/${locale}/services` },
          { name: service.i18n?.[locale]?.title ?? service.title, href: servicePath },
          { name: copy.title, href: path },
        ]}
      />
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4">
            <span className="w-fit rounded-full bg-[#E0F2FE] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#0284C7]">{copy.category}</span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#075985] sm:text-5xl">{copy.title}</h1>
            <p className="text-base font-semibold leading-relaxed text-[#475569] sm:text-lg">{copy.intro}</p>
          </header>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="mb-5 text-2xl font-extrabold text-[#075985]">{t("content.keyTakeaways")}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {body.bullets.map((bullet) => <div key={bullet} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /><span className="text-sm font-semibold leading-relaxed text-[#475569]">{bullet}</span></div>)}
            </div>
          </section>

          <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm font-semibold leading-relaxed text-amber-950 sm:p-8">
            <h2 className="mb-2 text-lg font-extrabold">{locale === "ms" ? "Sahkan skop pemasangan" : "确认安装范围"}</h2>
            <p>{SCOPE_NOTE[locale]}</p>
          </aside>

          <Link href={servicePath} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm font-bold text-[#075985] hover:border-sky-300">
            {locale === "ms" ? "Lihat semua servis dan kadar Aircond" : "查看空调服务与价格"} →
          </Link>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="mb-5 text-2xl font-extrabold text-[#075985]">{t("content.faqs")}</h2>
            <div className="space-y-4">
              {body.faqs.map((item) => <div key={item.q} className="rounded-2xl bg-slate-50 p-4"><h3 className="font-extrabold text-[#075985]">{item.q}</h3><p className="faq-answer mt-2 text-sm font-semibold leading-relaxed text-[#475569]">{item.a}</p></div>)}
            </div>
          </section>

          <div className="rounded-3xl bg-[#0284C7] p-6 text-white sm:p-8">
            <h2 className="text-2xl font-extrabold">{t("content.needHelp")}</h2>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-blue-50">{locale === "ms" ? "Hantar kapasiti pada plat nama, jenis unit dan lokasi untuk menyemak skop. Sebarang caj disahkan dalam sebut harga bertulis sebelum kerja." : "请发送设备铭牌容量、机型和地点以便核对范围。所有费用会在施工前以书面报价确认。"}</p>
            <a href={getWhatsAppLink({ service: copy.title, lang: locale })} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-white"><MessageCircle className="h-4 w-4" />{t("whatsappDesk.cta")}</a>
          </div>
        </div>
      </section>
      <NapContactStrip service={copy.title} />
      <LocaleTreeLinks locale={locale} />
    </>
  );
}
