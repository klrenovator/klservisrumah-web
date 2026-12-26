import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { resolveAreaSpecialty } from "@/lib/area-specialty-page-data";
import { locationDirectoryPath, locationHubPath, locationServicePath } from "@/lib/location-localized-routes";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getFAQSchema, getServiceSchema } from "@/lib/seo";
import { getWhatsAppLink } from "@/lib/whatsapp";

function pageText(locale: Locale, name: string, area: string, landmarks: string[], price: string) {
  const reference = landmarks.slice(0, 2).join(locale === "zh" ? "、" : locale === "ms" ? " dan " : " and ");
  const priced = /RM\s*\d/i.test(price);
  if (locale === "ms") {
    return {
      nav: "Jejak navigasi",
      overview: "Skop kerja",
      location: "Konteks lokasi",
      preparation: "Maklumat untuk semakan dan sebut harga",
      process: "Langkah seterusnya",
      faq: "Soalan lazim",
      exactAddress: `Rekod kawasan ${area} menyenaraikan rujukan seperti ${reference || area}. Gunakannya untuk mengenal pasti kawasan sahaja; ia bukan alamat kerja atau pengesahan liputan/tempahan. Hantar alamat tepat, foto kerja dan ukuran anggaran supaya skop serta akses boleh disemak.`,
      quote: priced
        ? `Harga permulaan yang diterbitkan ialah ${price}. Jumlah akhir bergantung pada skop, ukuran, keadaan sedia ada, bahan dan akses; minta sebut harga bertulis sebelum kerja dipersetujui.`
        : `Servis ini memerlukan sebut harga berdasarkan skop. Ukuran, keadaan sedia ada, bahan dan akses perlu disemak sebelum jumlah bertulis dipersetujui.`,
      steps: [
        "Hantar alamat tepat, foto yang jelas dan ukuran anggaran jika ada.",
        "Sahkan keadaan sedia ada, bahan dan akses serta perkara yang termasuk dalam skop.",
        "Semak skop bertulis dan sebut harga sebelum kerja dijadualkan.",
      ],
      faqItems: [
        { q: `Bagaimanakah ${name.toLowerCase()} di ${area} dinilai?`, a: "Skop disemak berdasarkan foto, ukuran, keadaan tapak dan akses. Pemeriksaan diperlukan apabila maklumat tersebut belum mencukupi untuk menentukan kerja." },
        { q: `Apakah maklumat yang perlu dihantar untuk ${name.toLowerCase()}?`, a: "Sertakan alamat tepat, foto kawasan kerja, ukuran anggaran, jenis hartanah dan sebarang sekatan akses yang diketahui." },
        { q: `Adakah harga akhir sama dengan harga permulaan?`, a: priced ? "Tidak semestinya. Harga permulaan yang diterbitkan bukan jumlah akhir; skop dan keadaan tapak disahkan dalam sebut harga bertulis." : "Tidak. Jumlah ditentukan selepas skop, ukuran, bahan dan keadaan tapak disemak serta dipersetujui secara bertulis." },
      ],
    };
  }
  if (locale === "zh") {
    return {
      nav: "面包屑导航",
      overview: "施工范围",
      location: "地点参考",
      preparation: "现场核对与报价所需资料",
      process: "后续步骤",
      faq: "常见问题",
      exactAddress: `${area}地区资料列出的地点参考包括${reference || area}。这些名称仅用于识别地区，并非施工地址，也不代表服务范围或预约已确认。请提供准确地址、施工照片和大致尺寸，以便核对施工范围与进场条件。`,
      quote: priced
        ? `已公布的起价为 ${price}。最终金额取决于施工范围、尺寸、现有状况、材料和进场条件；确认施工前请索取书面报价。`
        : "此服务需按施工范围报价。确认书面金额前须核对尺寸、现有状况、材料和进场条件。",
      steps: [
        "提供准确地址、清晰的施工照片及可用的大致尺寸。",
        "核对现有状况、材料、进场条件及报价所包含的工作。",
        "安排施工前先确认书面范围和报价。",
      ],
      faqItems: [
        { q: `如何评估${area}${name}的施工范围？`, a: "先根据照片、尺寸、现场状况和进场条件核对范围。若资料不足以判断工作内容，可能需要现场检查。" },
        { q: `询问${name}报价时需要提供什么？`, a: "请提供准确地址、施工位置照片、大致尺寸、房屋类型及已知的进场限制。" },
        { q: "最终价格是否等于公布的起价？", a: priced ? "不一定。公布的起价并非最终金额；须先在书面报价中确认施工范围和现场状况。" : "不是。须先核对并书面确认施工范围、尺寸、材料和现场状况。" },
      ],
    };
  }
  return {
    nav: "Breadcrumb",
    overview: "Work scope",
    location: "Location context",
    preparation: "What to share for a scope review and quote",
    process: "Next steps",
    faq: "Frequently asked questions",
    exactAddress: `The ${area} area record lists reference points such as ${reference || area}. Use them to identify the locality only; they are not the job address or a confirmation of service availability. Send the exact address, work photos and approximate measurements so scope and access can be reviewed.`,
    quote: priced
      ? `The published starting price is ${price}. The final amount depends on scope, measurements, existing condition, materials and access; request a written quotation before agreeing to the work.`
      : "This service is quoted by scope. Measurements, existing condition, materials and access should be reviewed before a written amount is agreed.",
    steps: [
      "Share the exact address, clear photos of the work and approximate measurements if available.",
      "Review the existing condition, materials, access and what the agreed scope includes.",
      "Check the written scope and quotation before scheduling work.",
    ],
    faqItems: [
      { q: `How is ${name.toLowerCase()} in ${area} assessed?`, a: "Scope is reviewed from photos, measurements, site condition and access. A site inspection may be needed when those details are not enough to define the work." },
      { q: `What should I send for a ${name.toLowerCase()} quote?`, a: "Provide the exact address, photos of the work area, approximate measurements, property type and any known access restrictions." },
      { q: "Will the final price match the starting price?", a: priced ? "Not necessarily. The published starting price is not the final amount; scope and site conditions are confirmed in a written quotation." : "No. The amount is determined after scope, measurements, materials and site conditions are reviewed and agreed in writing." },
    ],
  };
}

export function AreaSpecialtyPage({ params, locale }: { params: { areaSlug: string; serviceSlug: string; subserviceSlug: string }; locale: Locale }) {
  const data = resolveAreaSpecialty(params, locale);
  if (!data) notFound();

  const copy = pageText(locale, data.content.name, data.localizedArea.name, data.area.landmarks, data.localizedSub.price);
  const parentPath = locationServicePath("areas", data.area.slug, data.service.slug, locale);
  const globalSpecialtyPath = `${locale === "en" ? "" : `/${locale}`}/services/${data.service.slug}/${params.subserviceSlug}`;
  const faqs = [
    ...data.content.faqs.filter((faq) => !/warranty|guarantee|certified|insured|same.day|jaminan|保修|保证/i.test(`${faq.q} ${faq.a}`)).slice(0, 3),
    ...copy.faqItems,
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getServiceSchema({
        title: data.content.name,
        description: data.content.description,
        startPrice: data.localizedSub.price,
        slug: data.service.slug,
        path: data.path,
        includeCatalog: false,
      })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />

      <Breadcrumbs
        ariaLabel={copy.nav}
        items={[
          { name: locale === "ms" ? "Kawasan" : locale === "zh" ? "服务地区" : "Areas", href: locationDirectoryPath(locale) },
          { name: data.localizedArea.name, href: locationHubPath(data.area.slug, locale) },
          { name: data.localizedService.title, href: parentPath },
          { name: data.content.name, href: data.path },
        ]}
      />

      <main>
        <section className="bg-gradient-to-b from-slate-50 to-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <p className="text-sm font-extrabold uppercase tracking-wide text-sky-700">{data.localizedArea.name} · {data.localizedService.title}</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight text-sky-900 sm:text-5xl">{locale === "zh" ? `${data.localizedArea.name}${data.content.name}` : `${data.content.name} ${locale === "ms" ? "di" : "in"} ${data.localizedArea.name}`}</h1>
              <p className="mt-5 text-lg font-semibold leading-relaxed text-slate-700">{data.content.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={getWhatsAppLink({ service: data.content.name, lang: locale })} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-emerald-700">
                  {locale === "ms" ? "Minta sebut harga" : locale === "zh" ? "索取报价" : "Request a quote"}
                </a>
                <Link href={parentPath} className="rounded-xl border border-sky-200 bg-white px-5 py-3 text-sm font-extrabold text-sky-800 hover:bg-sky-50">
                  {locale === "ms" ? "Lihat servis kawasan" : locale === "zh" ? "查看地区服务" : "View area service"}
                </Link>
              </div>
              <p className="mt-5 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm font-semibold leading-relaxed text-slate-700">{copy.quote}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-sky-900">{copy.overview}</h2>
              <p className="mt-4 text-base leading-8 text-slate-700">{data.content.description}</p>
              {data.content.highlights.length > 0 && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {data.content.highlights.filter((item) => !/warranty|guarantee|certified|insured|jaminan|保修|保证/i.test(item)).slice(0, 6).map((item) => (
                    <li key={item} className="rounded-xl bg-slate-50 p-4 text-sm font-semibold leading-relaxed text-slate-700">{item}</li>
                  ))}
                </ul>
              )}
            </section>

            <section data-location-context="true" className="rounded-3xl border border-sky-100 bg-sky-50/50 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-sky-900">{copy.location}</h2>
              <p className="mt-4 text-sm font-semibold leading-7 text-slate-700">{copy.exactAddress}</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-label={locale === "ms" ? "Rujukan lokasi" : locale === "zh" ? "附近地点参考" : "Nearby references"}>
                {data.area.landmarks.slice(0, 4).map((landmark) => <span key={landmark} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600">{landmark}</span>)}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-sky-900">{copy.preparation}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">{copy.quote}</p>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-700 marker:text-sky-600">
                {copy.steps.map((step) => <li key={step}>{step}</li>)}
              </ul>
            </section>

            {data.content.process.length > 0 && (
              <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-2xl font-extrabold text-sky-900">{locale === "ms" ? "Proses kerja" : locale === "zh" ? "施工流程" : "Work process"}</h2>
                <ol className="mt-5 space-y-4">
                  {data.content.process.slice(0, 4).map((step) => (
                    <li key={`${step.step}-${step.title}`} className="flex gap-4 rounded-2xl bg-slate-50 p-4">
                      <span className="font-extrabold text-sky-700">{step.step}</span>
                      <div><h3 className="font-extrabold text-slate-800">{step.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{step.desc}</p></div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-sky-900">{copy.faq}</h2>
              <div className="mt-5 space-y-4">
                {faqs.map((faq, index) => <details key={`${faq.q}-${index}`} className="rounded-2xl bg-slate-50 p-4"><summary className="cursor-pointer font-extrabold text-slate-800">{faq.q}</summary><p className="mt-3 text-sm leading-7 text-slate-700">{faq.a}</p></details>)}
              </div>
            </section>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-sky-900">{locale === "ms" ? "Pautan berkaitan" : locale === "zh" ? "相关页面" : "Related pages"}</h2>
              <ul className="mt-4 space-y-3 text-sm font-bold">
                <li><Link className="text-sky-700 hover:underline" href={parentPath}>{data.localizedService.title} — {data.localizedArea.name}</Link></li>
                <li><Link className="text-sky-700 hover:underline" href={globalSpecialtyPath}>{data.content.name} — {locale === "ms" ? "semua kawasan" : locale === "zh" ? "服务详情" : "service details"}</Link></li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6">
              <h2 className="text-lg font-extrabold text-sky-900">{locale === "ms" ? "Skop sebelum tempahan" : locale === "zh" ? "预约前确认范围" : "Confirm scope before booking"}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">{locale === "ms" ? "Ketersediaan dan skop disahkan selepas alamat serta butiran tapak disemak." : locale === "zh" ? "核对地址和现场资料后，再确认是否可安排及具体施工范围。" : "Availability and scope are confirmed after the address and site details are reviewed."}</p>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
