import type { ServiceDetail } from "@/config/services-data";

/**
 * Wallpaper services are quote-only. Copy describes a broad set of wallcovering
 * types subject to product, substrate and site suitability; it does not promise
 * that every material or removal method works on every wall.
 */
export const wallpaperServices: Record<string, ServiceDetail> = {
  "wallpaper-installation": {
    slug: "wallpaper-installation",
    title: "Wallpaper & Wallcovering Installation",
    tagline: "Installation for paper, vinyl, non-woven, mural, peel-and-stick and specialty wallcoverings, subject to product and wall suitability.",
    description: "Wallpaper and wallcovering installation for homes and other interiors. The material, wall condition, pattern, seams, edges and access all affect the method and quotation. Share the product details and clear photos of the wall so suitability and preparation can be discussed before work is agreed. Specialty products such as murals and peel-and-stick coverings are assessed against their manufacturer guidance and the existing surface. Major plastering, structural repair, damp treatment and waterproofing are not included unless separately inspected and explicitly listed in the written scope.",
    startPrice: "Quote required",
    icon: "paint-brush",
    highlights: [
      "Paper, vinyl and non-woven wallcoverings assessed for the wall and product requirements",
      "Mural, peel-and-stick and specialty products reviewed before a method is agreed",
      "Pattern direction, seams, edges and room access included in scope discussion",
      "Any wall preparation and exclusions stated separately in the written quotation"
    ],
    // Keep material types as service-page content rather than thin child URLs.
    subServices: [],
    process: [
      { step: "01", title: "Share the wall and product details", desc: "Send the location, wall dimensions, clear photos and the wallcovering label or product instructions where available." },
      { step: "02", title: "Review suitability and preparation", desc: "Discuss the substrate, existing finish, pattern or panel layout, access and any preparation that may need a separate scope." },
      { step: "03", title: "Confirm the written quotation", desc: "Agree the measured area, material responsibility, included preparation, exclusions and any access requirements before booking." },
      { step: "04", title: "Install and review the agreed work", desc: "Installation follows the agreed product and site scope; check the finished seams, edges and alignment with the installer." }
    ],
    faqs: [
      { q: "What types of wallpaper can be installed?", a: "Paper, vinyl, non-woven, murals, peel-and-stick and other specialty wallcoverings can be assessed. The product instructions and wall surface determine whether a particular material is suitable; send the product details before booking." },
      { q: "Can wallpaper be installed over any wall?", a: "No. Existing coating, texture, repairs, cleanliness and moisture condition can affect adhesion and appearance. The wall needs to be assessed first; major plastering, structural repairs and damp treatment are not assumed to be included." },
      { q: "Do you supply the wallpaper?", a: "Material supply is not assumed. Confirm whether you will provide the rolls or want supply included in the quotation, and share the product specifications so the scope can be checked." },
      { q: "How is the installation price worked out?", a: "There is no published fixed rate for this service. The quotation depends on measured wall area, product and pattern, surface condition, preparation, room layout and access." }
    ],
    heroImage: "/hero/home-services-painters-kl.jpg",
    metaTitle: "Wallpaper Installation in Kuala Lumpur & Selangor",
    metaDesc: "Request a quote for wallpaper and wallcovering installation. Share the product, wall measurements and surface photos so suitability, preparation and scope can be reviewed.",
    aioSummary: "Wallpaper and wallcovering installation is quoted after reviewing the product, measured wall area, surface condition, preparation and access. Specialty coverings are subject to suitability checks.",
    warranty: "Ask for any applicable workmanship or product warranty terms to be stated in the written quotation.",
    i18n: {
      ms: {
        title: "Pemasangan Kertas Dinding & Penutup Dinding",
        tagline: "Pemasangan kertas, vinil, bukan tenunan, mural, jenis lekat sendiri dan penutup dinding khusus, tertakluk pada kesesuaian produk serta permukaan.",
        description: "Perkhidmatan pemasangan kertas dinding dan penutup dinding untuk ruang dalaman. Jenis bahan, keadaan dinding, corak, sambungan, bucu dan akses mempengaruhi kaedah kerja serta sebut harga. Kongsi butiran produk dan foto dinding yang jelas supaya kesesuaian serta persediaan boleh dibincangkan sebelum skop dipersetujui. Produk khusus seperti mural dan kertas jenis lekat sendiri perlu dinilai mengikut panduan pengeluar dan keadaan permukaan sedia ada. Kerja plaster utama, pembaikan struktur, rawatan lembap dan kalis air tidak termasuk melainkan diperiksa berasingan serta dinyatakan dalam skop bertulis.",
        highlights: ["Kertas dan penutup dinding bukan tenunan dinilai mengikut produk serta keadaan permukaan", "Vinil diperiksa berdasarkan jenis sandaran, corak, sambungan dan kegunaan ruang", "Mural, jenis lekat sendiri dan produk khusus dinilai sebelum kaedah dipersetujui", "Persediaan dinding dan pengecualian dinyatakan berasingan dalam sebut harga"],
        subServices: [],
        process: [
          { step: "01", title: "Kongsi butiran dinding dan produk", desc: "Hantar lokasi, ukuran dinding, foto yang jelas dan label atau arahan produk jika ada." },
          { step: "02", title: "Semak kesesuaian dan persediaan", desc: "Bincangkan permukaan, kemasan sedia ada, corak atau susunan panel, akses serta persediaan yang mungkin memerlukan skop berasingan." },
          { step: "03", title: "Sahkan sebut harga bertulis", desc: "Persetujui keluasan, pihak yang membekalkan bahan, persediaan yang termasuk, pengecualian dan keperluan akses sebelum tempahan." },
          { step: "04", title: "Pasang dan semak kerja dipersetujui", desc: "Pemasangan mengikut skop produk dan tapak yang dipersetujui; semak sambungan, bucu dan penjajaran selepas kerja." }
        ],
        faqs: [
          { q: "Apakah jenis kertas dinding yang boleh dipasang?", a: "Kertas, vinil, bukan tenunan, mural, jenis lekat sendiri dan penutup dinding khusus boleh dinilai. Arahan produk dan permukaan menentukan kesesuaian; hantar butiran produk sebelum tempahan." },
          { q: "Bolehkah kertas dinding dipasang pada semua jenis dinding?", a: "Tidak semestinya. Salutan sedia ada, tekstur, tampalan, kebersihan dan keadaan lembap boleh mempengaruhi lekatan serta rupa akhir. Dinding perlu dinilai dahulu; kerja plaster besar, struktur dan rawatan lembap tidak dianggap termasuk." },
          { q: "Adakah bahan kertas dinding dibekalkan?", a: "Bekalan bahan tidak dianggap termasuk secara automatik. Sahkan sama ada anda menyediakan gulungan atau mahu bekalan dimasukkan dalam sebut harga, dan kongsi spesifikasi produk untuk semakan." },
          { q: "Bagaimanakah harga pemasangan dikira?", a: "Tiada kadar tetap diterbitkan untuk servis ini. Sebut harga bergantung pada keluasan yang diukur, produk dan corak, keadaan permukaan, persediaan, susun atur ruang serta akses." }
        ],
        metaTitle: "Pemasangan Kertas Dinding di Kuala Lumpur & Selangor",
        metaDesc: "Minta sebut harga pemasangan kertas dinding. Kongsi produk, ukuran dinding dan foto permukaan untuk semakan kesesuaian, persediaan serta skop kerja.",
        aioSummary: "Pemasangan kertas dinding dan penutup dinding diberi sebut harga selepas produk, keluasan, keadaan permukaan, persediaan dan akses disemak. Produk khusus tertakluk pada kesesuaian.",
        warranty: "Minta sebarang terma waranti kerja atau produk yang berkaitan dinyatakan dalam sebut harga bertulis."
      },
      zh: {
        title: "墙纸与墙面饰材安装",
        tagline: "可评估纸质、乙烯基、无纺布、壁画、背胶及特色墙面饰材，须先确认产品与墙面是否适用。",
        description: "为室内空间提供墙纸及墙面饰材安装。材料类型、墙面状态、图案、接缝、收边和施工通道都会影响做法与报价。请提供产品资料和清晰墙面照片，先讨论适用性与准备工作，再确认施工范围。壁画、背胶墙纸等特殊产品须按厂家说明及现有墙面状况评估。大面积批灰、结构维修、潮湿处理和防水不默认包含，除非另行检查并写入施工范围。",
        highlights: ["纸质与无纺布墙纸按产品说明和墙面状态评估", "乙烯基墙面饰材会核对底材、图案、接缝和空间用途", "壁画、背胶及特殊饰材先确认施工条件再定方法", "墙面准备和不包含项目会在报价中分别列明"],
        subServices: [],
        process: [
          { step: "01", title: "提供墙面与产品资料", desc: "发送服务地点、墙面尺寸、清晰照片，以及产品标签或施工说明（如有）。" },
          { step: "02", title: "评估适用性和准备工作", desc: "讨论基层、现有饰面、图案或分片排布、进场条件，以及可能需要另行报价的准备项目。" },
          { step: "03", title: "确认书面报价范围", desc: "预约前确认测量面积、材料由谁提供、包含的准备工作、不包含项目和进场要求。" },
          { step: "04", title: "按约施工并检查", desc: "按已确认的产品和现场范围施工；完工后检查接缝、收边与图案对齐。" }
        ],
        faqs: [
          { q: "可以安装哪些墙纸？", a: "纸质、乙烯基、无纺布、壁画、背胶及特色墙面饰材都可以先评估。能否使用取决于产品说明和墙面状况，请在预约前发送产品资料。" },
          { q: "墙纸可以贴在任何墙面上吗？", a: "不一定。现有涂层、纹理、修补处、清洁度和潮湿状况都会影响粘贴与成品效果。需先检查墙面；大面积批灰、结构维修和潮湿处理不默认包含。" },
          { q: "墙纸材料由你们提供吗？", a: "材料供应不默认包含。请确认由您提供墙纸，还是需要把材料供应列入报价，并提供产品规格供评估。" },
          { q: "安装费用如何计算？", a: "此服务没有已公布的固定起价。报价会考虑实测面积、材料和图案、墙面状态、准备工作、房间布局及施工通道。" }
        ],
        metaTitle: "吉隆坡与雪兰莪墙纸及墙面饰材安装",
        metaDesc: "索取墙纸安装报价。提供产品资料、墙面尺寸和照片，以便评估材料适用性、墙面准备与施工范围。",
        aioSummary: "墙纸与墙面饰材安装根据产品、测量面积、墙面状况、准备工作和施工通道报价；特色材料须先确认适用性。",
        warranty: "如有适用的施工或产品保修，请要求在书面报价中列明。"
      }
    }
  },
  "wallpaper-removal": {
    slug: "wallpaper-removal",
    title: "Wallpaper & Wallcovering Removal",
    tagline: "Removal of existing wallpaper and wallcoverings, with the method and follow-up wall preparation confirmed after assessment.",
    description: "Wallpaper and wallcovering removal for renovation or decorating projects. The number of layers, adhesive, covering type and wall substrate affect the removal method and the condition revealed underneath. Share photos and any product details so the likely scope can be discussed. Removing the covering does not automatically include extensive adhesive treatment, plastering, repainting, structural repair or damp remediation; any follow-up work must be assessed, quoted and agreed separately. There is no promise that concealed wall damage will not be uncovered during removal.",
    startPrice: "Quote required",
    icon: "paint-brush",
    highlights: [
      "Removal method considered against the covering, adhesive and wall substrate",
      "Multiple layers and unknown coatings reviewed before work is confirmed",
      "Protection and disposal requirements included in the written scope discussion",
      "Adhesive treatment, plaster repairs and repainting identified as separate items when needed"
    ],
    // Keep removal methods as service-page content rather than thin child URLs.
    subServices: [],
    process: [
      { step: "01", title: "Identify the covering", desc: "Share photos, the number of rooms or walls, known layers and any product or adhesive information." },
      { step: "02", title: "Review the wall and removal scope", desc: "Discuss substrate, access, protection, waste handling and whether a small test area is appropriate." },
      { step: "03", title: "Separate removal from repairs", desc: "Confirm in writing what removal includes and whether adhesive treatment, plaster repairs or repainting are separate options." },
      { step: "04", title: "Remove and reassess", desc: "After the agreed covering is removed, review the exposed wall; concealed defects and added work require a separate assessment and approval." }
    ],
    faqs: [
      { q: "Can all wallpaper be removed without damaging the wall?", a: "That cannot be guaranteed. The covering, adhesive, number of layers and wall condition all matter, and removal may reveal damage that was hidden. A test area can help inform the method where appropriate." },
      { q: "Does removal include adhesive cleanup and repainting?", a: "Not automatically. Adhesive treatment, surface repairs, priming and repainting need to be identified in the written quotation as included or separate work." },
      { q: "Can vinyl, murals and specialty coverings be removed?", a: "They can be assessed, but backing, adhesive and manufacturer guidance may call for different methods. Share the product details and photos before agreeing the scope." },
      { q: "How is wallpaper removal priced?", a: "There is no published fixed rate. The quotation depends on area, layers, covering and adhesive type, wall substrate, protection, access and agreed disposal or follow-up work." }
    ],
    heroImage: "/hero/home-services-painters-kl.jpg",
    metaTitle: "Wallpaper Removal in Kuala Lumpur & Selangor",
    metaDesc: "Request a wallpaper removal quote. Covering layers, adhesive, wall condition, protection and any post-removal preparation are reviewed before work is agreed.",
    aioSummary: "Wallpaper removal is quoted after reviewing the covering, layers, adhesive, substrate, protection and disposal. Repairs or repainting after removal are separately scoped.",
    warranty: "Ask for any applicable workmanship or product warranty terms to be stated in the written quotation.",
    i18n: {
      ms: {
        title: "Penanggalan Kertas Dinding & Penutup Dinding",
        tagline: "Penanggalan kertas dinding sedia ada dengan kaedah dan persediaan susulan disahkan selepas penilaian.",
        description: "Perkhidmatan menanggalkan kertas dinding dan penutup dinding sedia ada untuk projek ubah suai atau dekorasi. Bilangan lapisan, jenis pelekat, bahan penutup dan substrat dinding mempengaruhi kaedah serta keadaan permukaan yang terdedah. Kongsi foto dan butiran produk jika ada supaya skop boleh dibincangkan. Penanggalan tidak secara automatik merangkumi rawatan pelekat secara menyeluruh, kerja plaster, cat semula, pembaikan struktur atau rawatan lembap; kerja susulan perlu dinilai, disebut harga dan dipersetujui berasingan. Kerosakan tersembunyi mungkin hanya kelihatan selepas penanggalan dan hasilnya tidak boleh dijamin terlebih dahulu.",
        highlights: ["Kaedah penanggalan dipilih selepas jenis penutup, pelekat dan substrat disemak", "Lapisan bertindih dan salutan yang tidak diketahui dinilai sebelum skop disahkan", "Perlindungan ruang dan pelupusan dibincangkan dalam skop bertulis", "Rawatan pelekat, pembaikan plaster dan cat semula dinyatakan berasingan jika diperlukan"],
        subServices: [],
        process: [
          { step: "01", title: "Kenal pasti penutup dinding", desc: "Kongsi foto, bilangan bilik atau dinding, lapisan yang diketahui serta maklumat produk atau pelekat." },
          { step: "02", title: "Semak dinding dan skop penanggalan", desc: "Bincangkan substrat, akses, perlindungan, pengendalian sisa dan sama ada kawasan ujian sesuai dibuat." },
          { step: "03", title: "Asingkan penanggalan daripada pembaikan", desc: "Sahkan secara bertulis apa yang termasuk dan sama ada rawatan pelekat, pembaikan plaster atau cat semula ialah pilihan berasingan." },
          { step: "04", title: "Tanggalkan dan nilai semula", desc: "Selepas penutup yang dipersetujui ditanggalkan, periksa dinding terdedah; kecacatan tersembunyi dan kerja tambahan perlu dinilai serta diluluskan berasingan." }
        ],
        faqs: [
          { q: "Bolehkah semua kertas dinding ditanggalkan tanpa merosakkan dinding?", a: "Itu tidak boleh dijamin. Jenis penutup, pelekat, bilangan lapisan dan keadaan dinding memainkan peranan; kerja menanggalkan mungkin mendedahkan kerosakan tersembunyi. Kawasan ujian boleh membantu menentukan kaedah jika sesuai." },
          { q: "Adakah penanggalan termasuk membersihkan pelekat dan mengecat semula?", a: "Tidak secara automatik. Rawatan pelekat, pembaikan permukaan, primer dan cat semula perlu dinyatakan dalam sebut harga sama ada termasuk atau kerja berasingan." },
          { q: "Bolehkah vinil, mural dan penutup khusus ditanggalkan?", a: "Jenis ini boleh dinilai, tetapi sandaran, pelekat dan arahan pengeluar mungkin memerlukan kaedah berbeza. Kongsi butiran produk dan foto sebelum skop dipersetujui." },
          { q: "Bagaimanakah harga penanggalan dikira?", a: "Tiada kadar tetap diterbitkan. Sebut harga bergantung pada keluasan, lapisan, jenis penutup dan pelekat, substrat dinding, perlindungan, akses serta pelupusan atau kerja susulan yang dipersetujui." }
        ],
        metaTitle: "Penanggalan Kertas Dinding di Kuala Lumpur & Selangor",
        metaDesc: "Minta sebut harga menanggalkan kertas dinding. Lapisan, pelekat, keadaan dinding, perlindungan dan persediaan susulan disemak sebelum kerja dipersetujui.",
        aioSummary: "Penanggalan kertas dinding diberi sebut harga selepas jenis penutup, lapisan, pelekat, substrat, perlindungan dan pelupusan dinilai. Pembaikan atau cat semula disebut harga berasingan.",
        warranty: "Minta sebarang terma waranti kerja atau produk yang berkaitan dinyatakan dalam sebut harga bertulis."
      },
      zh: {
        title: "墙纸与墙面饰材拆除",
        tagline: "拆除现有墙纸及墙面饰材；施工方法和后续墙面处理须先评估确认。",
        description: "为翻新或重新装饰项目提供墙纸及墙面饰材拆除。覆盖层数、胶黏剂、饰材类型和墙体基层会影响拆除方式，也会影响露出的墙面状况。请发送照片及已知产品资料，以便先讨论工作范围。拆除不自动包含大范围去胶、批灰、重涂、结构维修或潮湿处理；后续工作须另行评估、报价并确认。拆除过程中可能发现原先被遮住的墙面问题，不能预先保证墙体不会受影响。",
        highlights: ["根据饰材、胶黏剂和墙体基层评估拆除方法", "施工前确认多层覆盖及不明旧涂层的情况", "在书面范围中讨论家具防护、通道和废料处理", "需要时把去胶、批灰和重涂列为独立项目"],
        subServices: [],
        process: [
          { step: "01", title: "辨认现有饰材", desc: "提供照片、涉及的房间或墙面数量、已知层数，以及产品或胶黏剂资料。" },
          { step: "02", title: "评估墙体与拆除范围", desc: "讨论基层、施工通道、家具防护、废料处理，以及是否适合先做小范围测试。" },
          { step: "03", title: "把拆除与修补分开确认", desc: "书面确认拆除包含哪些项目，以及去胶、批灰或重涂是否为另行报价的选项。" },
          { step: "04", title: "拆除后再次检查", desc: "按约定拆除后检查露出的墙面；隐藏缺陷和新增工程须另行评估并取得同意。" }
        ],
        faqs: [
          { q: "所有墙纸都能拆除而不损伤墙面吗？", a: "无法保证。饰材、胶黏剂、层数和墙体状况都会影响结果，拆除时也可能发现原先被遮盖的问题。适用时可先做小范围测试，帮助判断方法。" },
          { q: "拆除服务包含清除胶水和重新粉刷吗？", a: "不自动包含。去胶、表面修补、底漆和重涂是否包含，应在书面报价中列明；也可能需要作为独立工作报价。" },
          { q: "乙烯基、壁画和特色饰材也能拆吗？", a: "可以先评估，但底层、胶黏剂和厂家说明可能要求不同做法。确认范围前请提供产品资料和现场照片。" },
          { q: "墙纸拆除费用如何计算？", a: "此服务没有已公布的固定起价。报价会考虑面积、层数、饰材和胶黏剂类型、基层、家具防护、通道，以及确认的废料处理或后续工作。" }
        ],
        metaTitle: "吉隆坡与雪兰莪墙纸及墙面饰材拆除",
        metaDesc: "索取墙纸拆除报价。施工前评估覆盖层、胶黏剂、墙面状况、防护要求及拆除后的准备工作。",
        aioSummary: "墙纸拆除根据饰材、层数、胶黏剂、基层、防护和废料处理报价；墙面修补或重涂另行确认。",
        warranty: "如有适用的施工或产品保修，请要求在书面报价中列明。"
      }
    }
  }
};
