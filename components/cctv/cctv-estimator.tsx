"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CCTV_PRICING, cctvExtraCableCharge, cctvHackingCharge, cctvHddAdditionalCharge, cctvMobileSetupCharge, cctvPackagePrice, cctvPvcCharge, suggestedCctvHdd, type CctvBrand, type CctvResolution, type CctvSystem } from "@/config/cctv-pricing";
import type { Locale } from "@/lib/i18n";

type Props = { locale?: Locale };
type Copy = {
  title: string; intro: string; system: string; brand: string; resolution: string; cameras: string; cameraKinds: string; monitor: string; devices: string; packageMode: string; suppliedMode: string; cable: string; extraCable: string; route: string; surface: string; casing: string; hacking: string; hackingMetres: string; casingSize: string; casingMetres: string; hdd: string; accessories: string; labour: string; addNvrSetup: string; addTesting: string; nvr: string; quantities: string; none: string; indoor: string; outdoor: string; bullet: string; turret: string; dome: string; ptz: string; monitorOptions: string[]; systems: [string,string,string]; resolutions: string[]; includedAllowance: string; estimate: string; custom: string; customText: string; total: string; extras: string; included: string; excluded: string; requirements: string; conditions: string; disclaimer: string; quote: string; includedPackage: string; customerEquipment: string; advancedOptions: string; cameraAndInstallation: string; recorderAndAccessories: string; ipBrandNames: Record<string,string>; wirelessBrandNames: Record<string,string>; accessoriesLabels: Record<string,string>; labourLabels: Record<string,string>; hddLabels: Record<string,string>; routeNames: string[]; noteFirstFree: string; noDouble: string; nvrGuide: string; cameraCountUnit: string; rm: string; highCeiling: string; relocation: string; setupNote: string; packageLabel: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    title: "CCTV quotation estimator", intro: "Choose your system and options. Fixed package prices apply only where shown; other combinations are clearly marked for a custom quotation.", system: "CCTV system type", brand: "Brand", resolution: "Resolution", cameras: "Number of cameras", cameraKinds: "Camera placement and style", monitor: "Optional monitor", devices: "Mobile devices for setup", packageMode: "How will you supply the system?", suppliedMode: "I have compatible equipment; price installation only", cable: "Cable route", extraCable: "Extra CAT6 beyond the included allowance (metres)", route: "Installation route", surface: "Surface route / standard casing", casing: "Additional PVC casing", hacking: "Concealed wiring / wall chasing", hackingMetres: "Hacking length (metres)", casingSize: "Additional casing size", casingMetres: "Additional casing metres", hdd: "HDD storage", accessories: "Optional accessories", labour: "Additional labour", addNvrSetup: "NVR installation & configuration (RM250)", addTesting: "Complete system testing (RM150)", nvr: "NVR / recorder (only if not already included)", quantities: "Camera quantities: 1–20", none: "None", indoor: "Indoor", outdoor: "Outdoor", bullet: "Bullet", turret: "Turret", dome: "Dome", ptz: "PTZ (model-dependent)", monitorOptions: ["None", "19.5 inch", "21.5 inch", "24 inch", "27 inch"], systems: ["Professional IP PoE", "Analog HD", "Wireless Wi-Fi"], resolutions: ["2MP", "4MP", "8MP / 4K"], includedAllowance: "Up to 20m of 100% copper CAT6 per camera is included in applicable wired packages. Extra cable: RM10/m.", estimate: "Quotation summary", custom: "Custom quotation required", customText: "Our technical team will review equipment availability, compatibility and the selected installation conditions before confirming a price.", total: "Estimated total", extras: "Selected additions", included: "Included in this package", excluded: "Not included / may cost extra", requirements: "Customer requirements", conditions: "Price and installation conditions", disclaimer: "Final quotation may depend on site inspection, equipment compatibility, actual cable route, access and installation conditions. No appointment time is confirmed by this estimate.", quote: "Request CCTV quotation on WhatsApp", includedPackage: "Complete supply-and-install IP package", customerEquipment: "Customer-supplied compatible equipment", advancedOptions: "Advanced options", cameraAndInstallation: "Camera & installation details", recorderAndAccessories: "Recorder & add-ons", ipBrandNames: { hikvision: "Hikvision", dahua: "Dahua", uniview: "Uniview (UNV)", tiandy: "Tiandy", "tp-link-vigi": "TP-Link VIGI" }, wirelessBrandNames: { "tp-link-tapo": "TP-Link Tapo", imou: "Imou", ezviz: "EZVIZ", reolink: "Reolink" }, accessoriesLabels: { poeSwitch8PortGigabit: "8-port gigabit PoE switch", poeSwitch16PortGigabit: "16-port gigabit PoE switch", upsFrom: "UPS (from)", junctionBoxEach: "CCTV junction box (each)", cameraBracketEach: "Camera bracket (each)", networkCabinetFrom: "Network cabinet (from)", surgeProtectorFrom: "Surge protector (from)", extraPowerSupplyFrom: "Extra power supply (from)", usbMouseEach: "Standard USB mouse", nvr4Channel: "4-channel NVR", nvr8Channel: "8-channel NVR", nvr16Channel: "16-channel NVR" }, labourLabels: { wiredExistingCablePerCamera: "Wired camera on existing suitable cable (per camera)", wiredNewInstallationPerCamera: "Wired camera new standard installation (per camera)", wirelessMountingPerCamera: "Wireless mounting only (per camera)", wirelessMountingAndSetupPerCamera: "Wireless mounting + app setup (per camera; alternative to mounting only)", nvrInstallationAndConfiguration: "NVR installation & configuration", completeSystemTesting: "Complete system testing", relocationPerCameraFrom: "CCTV relocation (from, per camera)", highCeilingPerCamera: "High-ceiling work (per camera; quote within range)" }, hddLabels: { 0: "Not applicable / quote required", 1: "1TB", 2: "2TB", 4: "4TB", 6: "6TB", 8: "8TB" }, routeNames: ["Surface wiring / standard PVC casing", "Concealed wiring / wall chasing"], noteFirstFree: "First mobile device setup is free; each additional device is RM40.", noDouble: "Package-included labour, NVR, HDD, standard cable/casing and testing are not charged again.", nvrGuide: "Suggested NVR: 1–4 cameras: 4/8-channel; 5–8: 8-channel; 9–16: 16-channel; 17–20: 32-channel. Check PoE ports/power, bandwidth, HDD and resolution support; some NVRs need a separate PoE switch.", cameraCountUnit: "camera(s)", rm: "RM", highCeiling: "RM300–RM500 per camera, subject to access and equipment; excluded from any fixed estimate.", relocation: "From RM450 per camera; cable/materials/access costs are assessed separately.", setupNote: "One device is included as a free setup allowance; app setup depends on model compatibility and a working Wi-Fi/network connection.", packageLabel: "Package price"
  },
  ms: {
    title: "Penganggar sebut harga CCTV", intro: "Pilih sistem dan pilihan anda. Harga pakej tetap hanya terpakai pada konfigurasi yang ditunjukkan; kombinasi lain akan ditandakan untuk sebut harga tersuai.", system: "Jenis sistem CCTV", brand: "Jenama", resolution: "Resolusi", cameras: "Bilangan kamera", cameraKinds: "Lokasi dan jenis kamera", monitor: "Monitor pilihan", devices: "Peranti mudah alih untuk persediaan", packageMode: "Bagaimana sistem dibekalkan?", suppliedMode: "Saya sudah ada peralatan serasi; kira pemasangan sahaja", cable: "Laluan kabel", extraCable: "Kabel CAT6 tambahan melebihi elaun (meter)", route: "Laluan pemasangan", surface: "Laluan permukaan / casing standard", casing: "Casing PVC tambahan", hacking: "Pendawaian tersembunyi / tebuk dinding", hackingMetres: "Panjang tebuk (meter)", casingSize: "Saiz casing tambahan", casingMetres: "Meter casing tambahan", hdd: "Storan HDD", accessories: "Aksesori pilihan", labour: "Kerja tambahan", addNvrSetup: "Pemasangan & konfigurasi NVR (RM250)", addTesting: "Ujian sistem lengkap (RM150)", nvr: "NVR / perakam (jika belum termasuk)", quantities: "Bilangan kamera: 1–20", none: "Tiada", indoor: "Dalam bangunan", outdoor: "Luar bangunan", bullet: "Bullet", turret: "Turret", dome: "Dome", ptz: "PTZ (bergantung model)", monitorOptions: ["Tiada", "19.5 inci", "21.5 inci", "24 inci", "27 inci"], systems: ["IP PoE profesional", "Analog HD", "Wayarles Wi-Fi"], resolutions: ["2MP", "4MP", "8MP / 4K"], includedAllowance: "Sehingga 20m CAT6 kuprum tulen 100% bagi setiap kamera termasuk dalam pakej berwayar yang berkenaan. Kabel tambahan: RM10/m.", estimate: "Ringkasan sebut harga", custom: "Perlu sebut harga tersuai", customText: "Pasukan teknikal akan menyemak ketersediaan peralatan, keserasian dan keadaan pemasangan sebelum mengesahkan harga.", total: "Jumlah anggaran", extras: "Tambahan pilihan", included: "Termasuk dalam pakej", excluded: "Tidak termasuk / mungkin dikenakan caj", requirements: "Keperluan pelanggan", conditions: "Syarat harga dan pemasangan", disclaimer: "Sebut harga akhir mungkin bergantung pada tinjauan tapak, keserasian peralatan, laluan kabel sebenar, akses dan keadaan pemasangan. Anggaran ini tidak mengesahkan masa janji temu.", quote: "Minta sebut harga CCTV melalui WhatsApp", includedPackage: "Pakej lengkap bekalan dan pemasangan IP", customerEquipment: "Peralatan serasi dibekalkan pelanggan", advancedOptions: "Pilihan lanjutan", cameraAndInstallation: "Butiran kamera & pemasangan", recorderAndAccessories: "Perakam & tambahan", ipBrandNames: { hikvision: "Hikvision", dahua: "Dahua", uniview: "Uniview (UNV)", tiandy: "Tiandy", "tp-link-vigi": "TP-Link VIGI" }, wirelessBrandNames: { "tp-link-tapo": "TP-Link Tapo", imou: "Imou", ezviz: "EZVIZ", reolink: "Reolink" }, accessoriesLabels: { poeSwitch8PortGigabit: "Suis PoE gigabit 8 port", poeSwitch16PortGigabit: "Suis PoE gigabit 16 port", upsFrom: "UPS (daripada)", junctionBoxEach: "Kotak simpang CCTV (setiap satu)", cameraBracketEach: "Pendakap kamera (setiap satu)", networkCabinetFrom: "Kabinet rangkaian (daripada)", surgeProtectorFrom: "Pelindung lonjakan (daripada)", extraPowerSupplyFrom: "Bekalan kuasa tambahan (daripada)", usbMouseEach: "Tetikus USB standard", nvr4Channel: "NVR 4 saluran", nvr8Channel: "NVR 8 saluran", nvr16Channel: "NVR 16 saluran" }, labourLabels: { wiredExistingCablePerCamera: "Kamera berwayar pada kabel sedia ada yang sesuai (setiap kamera)", wiredNewInstallationPerCamera: "Pemasangan baharu kamera berwayar (setiap kamera)", wirelessMountingPerCamera: "Pemasangan kamera wayarles sahaja (setiap kamera)", wirelessMountingAndSetupPerCamera: "Pemasangan wayarles + persediaan aplikasi (setiap kamera; ganti pilihan pemasangan sahaja)", nvrInstallationAndConfiguration: "Pemasangan & konfigurasi NVR", completeSystemTesting: "Ujian sistem lengkap", relocationPerCameraFrom: "Pemindahan CCTV (daripada, setiap kamera)", highCeilingPerCamera: "Kerja siling tinggi (setiap kamera; harga mengikut julat)" }, hddLabels: { 0: "Tidak berkenaan / sebut harga", 1: "1TB", 2: "2TB", 4: "4TB", 6: "6TB", 8: "8TB" }, routeNames: ["Pendawaian permukaan / casing PVC standard", "Pendawaian tersembunyi / tebuk dinding"], noteFirstFree: "Persediaan peranti mudah alih pertama percuma; setiap peranti tambahan RM40.", noDouble: "Buruh, NVR, HDD, kabel/casing standard dan ujian yang sudah termasuk dalam pakej tidak dicaj dua kali.", nvrGuide: "Cadangan NVR: 1–4 kamera: 4/8 saluran; 5–8: 8 saluran; 9–16: 16 saluran; 17–20: 32 saluran. Semak port/kuasa PoE, jalur lebar, HDD dan sokongan resolusi; sesetengah NVR memerlukan suis PoE berasingan.", cameraCountUnit: "kamera", rm: "RM", highCeiling: "RM300–RM500 setiap kamera, bergantung pada akses dan peralatan; tidak termasuk dalam anggaran tetap.", relocation: "Daripada RM450 setiap kamera; kabel/bahan/akses dinilai berasingan.", setupNote: "Satu peranti diberikan sebagai elaun persediaan percuma; persediaan aplikasi tertakluk pada keserasian model dan rangkaian/Wi-Fi yang berfungsi.", packageLabel: "Harga pakej"
  },
  zh: {
    title: "CCTV 报价估算器", intro: "选择系统与选项。只有列明的配置适用固定套餐价；其他组合会清楚标示为需要定制报价。", system: "CCTV系统类型", brand: "品牌", resolution: "分辨率", cameras: "摄像头数量", cameraKinds: "安装位置与摄像头类型", monitor: "可选显示器", devices: "需要设置的手机设备数", packageMode: "系统由谁提供？", suppliedMode: "我已有兼容设备；仅估算安装人工", cable: "布线路径", extraCable: "超过标准额度的CAT6额外长度（米）", route: "安装路径", surface: "明线 / 标准PVC线槽", casing: "额外PVC线槽", hacking: "暗线 / 墙面开槽", hackingMetres: "开槽长度（米）", casingSize: "额外线槽尺寸", casingMetres: "额外线槽长度（米）", hdd: "硬盘存储", accessories: "可选配件", labour: "额外人工", addNvrSetup: "NVR安装与配置（RM250）", addTesting: "完整系统测试（RM150）", nvr: "NVR / 录像机（仅在套餐未包含时）", quantities: "摄像头数量：1–20", none: "无", indoor: "室内", outdoor: "室外", bullet: "枪机", turret: "炮塔机", dome: "半球机", ptz: "云台PTZ（依型号而定）", monitorOptions: ["无", "19.5英寸", "21.5英寸", "24英寸", "27英寸"], systems: ["专业IP PoE", "模拟高清", "无线Wi-Fi"], resolutions: ["2MP", "4MP", "8MP / 4K"], includedAllowance: "适用的有线套餐每台摄像头含最多20米100%纯铜CAT6线。额外线缆：RM10/米。", estimate: "报价明细", custom: "需要定制报价", customText: "技术团队会先核实设备供应、兼容性与现场安装条件，再确认价格。", total: "预估总额", extras: "所选附加项目", included: "套餐已包含", excluded: "不包含 / 可能另收费", requirements: "客户需准备", conditions: "价格与施工条件", disclaimer: "最终报价可能取决于现场勘察、设备兼容性、实际布线路径、施工通道及安装条件。本估算不代表已确认预约时间。", quote: "通过WhatsApp索取CCTV报价", includedPackage: "IP设备供应与安装完整套餐", customerEquipment: "客户提供兼容设备", advancedOptions: "高级选项", cameraAndInstallation: "摄像头与安装详情", recorderAndAccessories: "录像设备与附加配件", ipBrandNames: { hikvision: "Hikvision 海康威视", dahua: "Dahua 大华", uniview: "Uniview (UNV)", tiandy: "Tiandy 天地伟业", "tp-link-vigi": "TP-Link VIGI" }, wirelessBrandNames: { "tp-link-tapo": "TP-Link Tapo", imou: "Imou 乐橙", ezviz: "EZVIZ 萤石", reolink: "Reolink" }, accessoriesLabels: { poeSwitch8PortGigabit: "8口千兆PoE交换机", poeSwitch16PortGigabit: "16口千兆PoE交换机", upsFrom: "UPS（起价）", junctionBoxEach: "CCTV接线盒（每个）", cameraBracketEach: "摄像头支架（每个）", networkCabinetFrom: "网络机柜（起价）", surgeProtectorFrom: "浪涌保护器（起价）", extraPowerSupplyFrom: "额外电源（起价）", usbMouseEach: "标准USB鼠标", nvr4Channel: "4路NVR", nvr8Channel: "8路NVR", nvr16Channel: "16路NVR" }, labourLabels: { wiredExistingCablePerCamera: "利用现有合适线缆安装有线摄像头（每台）", wiredNewInstallationPerCamera: "有线摄像头新安装（每台）", wirelessMountingPerCamera: "无线摄像头仅安装（每台）", wirelessMountingAndSetupPerCamera: "无线安装+App设置（每台；与仅安装二选一）", nvrInstallationAndConfiguration: "NVR安装与配置", completeSystemTesting: "完整系统测试", relocationPerCameraFrom: "CCTV移机（每台起）", highCeilingPerCamera: "高处安装（每台；按范围报价）" }, hddLabels: { 0: "不适用 / 需报价", 1: "1TB", 2: "2TB", 4: "4TB", 6: "6TB", 8: "8TB" }, routeNames: ["明线 / 标准PVC线槽", "暗线 / 墙面开槽"], noteFirstFree: "首次手机设备设置免费；每增加一台设备RM40。", noDouble: "套餐已含的人工、NVR、硬盘、标准线缆/线槽及测试不会重复收费。", nvrGuide: "NVR建议：1–4台：4/8路；5–8台：8路；9–16台：16路；17–20台：32路。须核对PoE端口/功率、带宽、硬盘及分辨率支持；部分NVR需另配PoE交换机。", cameraCountUnit: "台摄像头", rm: "RM", highCeiling: "每台RM300–RM500，依现场通道与设备而定；不包含在固定估算内。", relocation: "每台RM450起；线缆、材料与高处通道另行评估。", setupNote: "首次设备设置免费；App设置须视型号兼容性及可用Wi-Fi/网络而定。", packageLabel: "套餐价格"
  }
};

const ACCESSORY_KEYS = Object.keys(CCTV_PRICING.accessories) as (keyof typeof CCTV_PRICING.accessories)[];
const ACCESSORY_PRICE: Record<keyof typeof CCTV_PRICING.accessories, number> = CCTV_PRICING.accessories;
const LABOUR_KEYS = Object.keys(CCTV_PRICING.labour) as (keyof typeof CCTV_PRICING.labour)[];

const money = (n: number) => `RM${n.toLocaleString("en-MY")}`;

export function CctvEstimator({ locale = "en" }: Props) {
  const t = COPY[locale];
  const [system, setSystem] = useState<CctvSystem>("ip");
  const [brand, setBrand] = useState<CctvBrand>("hikvision");
  const [resolution, setResolution] = useState<CctvResolution>("4mp");
  const [cameras, setCameras] = useState(4);
  const [cameraUses, setCameraUses] = useState<string[]>(["outdoor"]);
  const [cameraStyle, setCameraStyle] = useState("bullet");
  const [monitor, setMonitor] = useState("0");
  const [devices, setDevices] = useState(1);
  const [customerSupplied, setCustomerSupplied] = useState(false);
  const [extraCable, setExtraCable] = useState(0);
  const [casingSize, setCasingSize] = useState<keyof typeof CCTV_PRICING.pvc.perMetre>("16x16");
  const [casingMetres, setCasingMetres] = useState(0);
  const [hackingMetres, setHackingMetres] = useState(0);
  const [hdd, setHdd] = useState(0);
  const [accessories, setAccessories] = useState<Partial<Record<keyof typeof CCTV_PRICING.accessories, number>>>({});
  const [labour, setLabour] = useState<Partial<Record<keyof typeof CCTV_PRICING.labour, boolean>>>({});

  const wiredBrands = system === "wireless" ? t.wirelessBrandNames : t.ipBrandNames;
  const availableBrands = Object.keys(wiredBrands);
  const currentBrand = availableBrands.includes(brand) ? brand : availableBrands[0] as CctvBrand;
  const isWireless = system === "wireless";
  const isIp = system === "ip";
  const packageResult = useMemo(() => cctvPackagePrice({ system, brand: currentBrand, resolution, cameras }), [system, currentBrand, resolution, cameras]);
  const standardHdd = useMemo(() => suggestedCctvHdd(system, resolution, cameras), [system, resolution, cameras]);
  const isFixedPackage = !customerSupplied && packageResult.amount !== null;
  const selectedHdd = hdd || (isFixedPackage ? Number(standardHdd) : 0);
  const hddUpgrade = cctvHddAdditionalCharge({ packageIncluded: isFixedPackage, includedCapacity: Number(standardHdd), selectedCapacity: hdd });
  const monitorPrice = Number(monitor) ? CCTV_PRICING.monitors[Number(monitor) as keyof typeof CCTV_PRICING.monitors] : 0;
  const cableCost = isWireless ? 0 : cctvExtraCableCharge(extraCable);
  const casingCost = cctvPvcCharge(casingSize, casingMetres);
  const hackingCost = isWireless ? 0 : cctvHackingCharge(hackingMetres);
  const mobileCost = cctvMobileSetupCharge(devices);

  const laborLines = useMemo(() => {
    const active = Object.entries(labour).filter(([, on]) => on).map(([key]) => key as keyof typeof CCTV_PRICING.labour);
    if (isFixedPackage) return [];
    const lines: { key: string; label: string; amount: number; quote?: boolean }[] = [];
    if (active.includes("wiredExistingCablePerCamera") && !isWireless) lines.push({ key: "wiredExistingCablePerCamera", label: t.labourLabels.wiredExistingCablePerCamera, amount: CCTV_PRICING.labour.wiredExistingCablePerCamera * cameras });
    if (active.includes("wiredNewInstallationPerCamera") && !isWireless) lines.push({ key: "wiredNewInstallationPerCamera", label: t.labourLabels.wiredNewInstallationPerCamera, amount: CCTV_PRICING.labour.wiredNewInstallationPerCamera * cameras });
    if (active.includes("wirelessMountingPerCamera") && isWireless) lines.push({ key: "wirelessMountingPerCamera", label: t.labourLabels.wirelessMountingPerCamera, amount: CCTV_PRICING.labour.wirelessMountingPerCamera * cameras });
    if (active.includes("wirelessMountingAndSetupPerCamera") && isWireless) lines.push({ key: "wirelessMountingAndSetupPerCamera", label: t.labourLabels.wirelessMountingAndSetupPerCamera, amount: CCTV_PRICING.labour.wirelessMountingAndSetupPerCamera * cameras });
    if (active.includes("nvrInstallationAndConfiguration") && !isWireless) lines.push({ key: "nvrInstallationAndConfiguration", label: t.labourLabels.nvrInstallationAndConfiguration, amount: CCTV_PRICING.labour.nvrInstallationAndConfiguration });
    if (active.includes("completeSystemTesting")) lines.push({ key: "completeSystemTesting", label: t.labourLabels.completeSystemTesting, amount: CCTV_PRICING.labour.completeSystemTesting });
    if (active.includes("relocationPerCameraFrom")) lines.push({ key: "relocationPerCameraFrom", label: t.labourLabels.relocationPerCameraFrom, amount: CCTV_PRICING.labour.relocationPerCameraFrom * cameras, quote: true });
    if (active.includes("highCeilingPerCamera")) lines.push({ key: "highCeilingPerCamera", label: t.labourLabels.highCeilingPerCamera, amount: CCTV_PRICING.labour.highCeilingPerCamera.min * cameras, quote: true });
    return lines;
  }, [labour, isFixedPackage, isWireless, cameras, t.labourLabels]);

  const accessoryLines = ACCESSORY_KEYS.flatMap((key) => {
    // A standard IP package includes one compatible NVR. It is never charged
    // again; selecting an additional recorder is routed to custom quotation.
    if (isFixedPackage && ["nvr4Channel", "nvr8Channel", "nvr16Channel"].includes(key)) return [];
    const qty = accessories[key] ?? 0;
    return qty > 0 ? [{ key, label: t.accessoriesLabels[key], qty, amount: ACCESSORY_PRICE[key] * qty }] : [];
  });

  const basePackage = customerSupplied ? 0 : packageResult.amount ?? 0;
  const knownSubtotal = basePackage + hddUpgrade + monitorPrice + cableCost + casingCost + hackingCost + mobileCost + laborLines.reduce((s, line) => s + line.amount, 0) + accessoryLines.reduce((s, line) => s + line.amount, 0);
  const customReason = customerSupplied
    ? "Equipment is supplied by the customer; this estimate covers only the selected priced labour and additions, not the complete system or unselected parts."
    : packageResult.amount === null ? packageResult.reason : "";
  const quoteOnly = customerSupplied || packageResult.amount === null || laborLines.some((line) => line.quote);
  const fixedTotal = !quoteOnly ? knownSubtotal : null;

  const includedItems = isFixedPackage
    ? isIp
      ? ["Selected cameras and a compatible NVR", `Standard HDD allowance (${standardHdd}TB recommended)`, "20m 100% copper CAT6 per camera allowance", "Standard PVC casing for the included route", "Standard installation labour", "Basic NVR configuration", "First mobile setup", "Complete system testing"]
      : ["Selected camera units", "Standard mounting labour"]
    : customerSupplied
      ? ["Only the labour/additions selected below; customer-owned equipment remains customer-supplied"]
      : ["Only items explicitly selected and priced in the breakdown"];
  const excludedItems = isFixedPackage
    ? isIp
      ? ["Monitor unless selected", "Extra CAT6 beyond included allowance", "Extra/larger PVC casing beyond allowance", "Concealed hacking", "High-ceiling/special access", "Painting or extensive wall repair", "Defective existing equipment or major network work", "Unselected accessories"]
      : ["Memory card", "Cloud subscription", "Power extension or new electrical point", "Additional wiring", "High-ceiling or special access", "Wi-Fi/router troubleshooting", "Mobile app setup (select device count; first device setup is free)", "Premium 4K/PTZ/solar/battery model upgrades"]
    : ["Unselected cameras, equipment, replacement parts and materials", "New electrical points, network upgrades and major troubleshooting", "Special access, concealed wiring, painting and extensive wall repairs"];

  function chooseSystem(next: CctvSystem) {
    setSystem(next);
    const brands = next === "wireless" ? Object.keys(t.wirelessBrandNames) : Object.keys(t.ipBrandNames);
    if (!brands.includes(brand)) setBrand(brands[0] as CctvBrand);
    setCustomerSupplied(false);
    setLabour({});
  }

  function toggleAccessory(key: keyof typeof CCTV_PRICING.accessories) {
    setAccessories((previous) => ({ ...previous, [key]: previous[key] ? 0 : 1 }));
  }

  function toggleLabour(key: keyof typeof CCTV_PRICING.labour) {
    setLabour((previous) => {
      const next = { ...previous };
      if (next[key]) delete next[key];
      else next[key] = true;
      if (key === "wiredExistingCablePerCamera") delete next.wiredNewInstallationPerCamera;
      if (key === "wiredNewInstallationPerCamera") delete next.wiredExistingCablePerCamera;
      if (key === "wirelessMountingPerCamera") delete next.wirelessMountingAndSetupPerCamera;
      if (key === "wirelessMountingAndSetupPerCamera") delete next.wirelessMountingPerCamera;
      return next;
    });
  }

  const selectedSystemLabel = t.systems[system === "ip" ? 0 : system === "analog" ? 1 : 2];
  const brandLabel = wiredBrands[currentBrand] ?? currentBrand;
  const accessoryMessage = accessoryLines.map((line) => `${line.label}: ${line.qty} × ${money(ACCESSORY_PRICE[line.key])} = ${money(line.amount)}`);
  const lines = [
    `CCTV quotation request (${locale.toUpperCase()})`,
    `System: ${selectedSystemLabel}`,
    `Brand: ${brandLabel}`,
    `Resolution: ${t.resolutions[resolution === "2mp" ? 0 : resolution === "4mp" ? 1 : 2]}`,
    `Cameras: ${cameras} (${cameraUses.map((v) => v === "indoor" ? t.indoor : t.outdoor).join(" / ")}; ${cameraStyle})`,
    `Monitor: ${monitor === "0" ? t.none : `${monitor} inch (${money(monitorPrice)})`}`,
    `Mobile devices: ${devices} (${mobileCost ? money(mobileCost) : "free first device"})`,
    `Cable: ${isWireless ? "wireless data; power route subject to inspection" : `${CCTV_PRICING.cabling.includedMetresPerCamera * cameras}m included allowance, ${extraCable}m extra (${money(cableCost)})`}`,
    `PVC casing: ${casingMetres}m extra, size ${casingSize} (${money(casingCost)})`,
    `Hacking: ${hackingMetres}m (${money(hackingCost)}; formula MAX(RM300, metres × RM35))`,
    `HDD: ${selectedHdd ? `${selectedHdd}TB` : "not selected / quote required"}${hddUpgrade ? ` (${money(hddUpgrade)} upgrade/addition)` : isFixedPackage ? " (package allowance included)" : ""}`,
    `NVR: ${isFixedPackage ? "compatible NVR included" : ""}${accessoryLines.filter((x) => x.key.startsWith("nvr")).map((x) => `${x.label} ${money(x.amount)}`).join(", ")}`,
    `Accessories: ${accessoryMessage.length ? accessoryMessage.join("; ") : "none selected"}`,
    `Labour: ${laborLines.length ? laborLines.map((x) => `${x.label}: ${money(x.amount)}${x.quote ? " onwards / confirm after inspection" : ""}`).join("; ") : isFixedPackage ? "standard labour, NVR configuration and system testing included" : "no extra labour selected"}`,
    `Included: ${includedItems.join("; ")}`,
    `Excluded / potential extras: ${excludedItems.join("; ")}`,
    fixedTotal !== null ? `Estimated itemized total: ${money(fixedTotal)}` : `Custom quotation required. Known selected additions subtotal (not a complete system price): ${money(knownSubtotal)}. ${customReason}`,
    "Please note that the final quotation may be subject to site inspection, equipment compatibility, actual cable routing and installation conditions."
  ];
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;

  return (
    <section id="cctv-estimator" aria-labelledby="cctv-estimator-title" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <header className="mb-4 max-w-3xl">
        <h2 id="cctv-estimator-title" className="text-xl font-bold text-slate-900 sm:text-2xl">{t.title}</h2>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">{t.intro}</p>
      </header>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)]">
        <div className="order-2 min-w-0 space-y-3 xl:order-1">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4">
            <Field label={t.system} help={t.customText}>
              <div className="grid gap-2 sm:grid-cols-3">{t.systems.map((label, index) => {
                const value: CctvSystem = index === 0 ? "ip" : index === 1 ? "analog" : "wireless";
                return <Choice key={value} label={label} selected={system === value} onClick={() => chooseSystem(value)} />;
              })}</div>
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={t.brand} help={isIp ? "IP brand adjustments are applied only to published 4/6/8-camera quantities. Other counts need a model-specific quote." : "Brand and model availability varies; confirm exact compatibility before ordering."}>
                <select className={selectClass} value={currentBrand} onChange={(e) => setBrand(e.target.value as CctvBrand)}>{Object.entries(wiredBrands).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
              </Field>
              <Field label={t.resolution} help="Resolution describes image detail. Higher resolutions need compatible recorders and may reduce recording duration on the same HDD.">
                <select className={selectClass} value={resolution} onChange={(e) => setResolution(e.target.value as CctvResolution)}>{t.resolutions.map((label, index) => <option key={label} value={index === 0 ? "2mp" : index === 1 ? "4mp" : "8mp"}>{label}</option>)}</select>
              </Field>
              <Field label={t.cameras} help={t.quantities}>
                <select className={selectClass} value={cameras} onChange={(e) => setCameras(Number(e.target.value))}>
                  {Array.from({ length: 20 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count}</option>)}
                </select>
              </Field>
              <Field label={t.packageMode} help={isFixedPackage ? t.noDouble : "A customer-supplied installation estimate does not include equipment prices."}>
                <select className={selectClass} value={customerSupplied ? "supplied" : "package"} onChange={(e) => { setCustomerSupplied(e.target.value === "supplied"); setLabour({}); }}>
                  <option value="package">{t.includedPackage}</option><option value="supplied">{t.customerEquipment}</option>
                </select>
              </Field>
            </div>
          </div>

          <details className="group rounded-2xl border border-slate-200 bg-white">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 [&::-webkit-details-marker]:hidden">
              <span>{t.cameraAndInstallation}</span><span aria-hidden="true" className="text-lg text-sky-700 transition group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-4 border-t border-slate-100 p-4">
              <Field label={t.cameraKinds} help="Choose the intended viewing area and physical camera style. PTZ and other premium models are quoted by exact model.">
                <div className="flex flex-wrap gap-2">{[["indoor", t.indoor], ["outdoor", t.outdoor]].map(([value, label]) => <label key={value} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm"><input type="checkbox" checked={cameraUses.includes(value)} onChange={() => setCameraUses((p) => p.includes(value) ? p.filter((x) => x !== value) : [...p, value])} />{label}</label>)}
                  <select className={`${selectClass} max-w-48`} value={cameraStyle} onChange={(e) => setCameraStyle(e.target.value)}>{[["bullet", t.bullet], ["turret", t.turret], ["dome", t.dome], ["ptz", t.ptz]].map(([v, label]) => <option value={v} key={v}>{label}</option>)}</select>
                </div>
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label={t.monitor} help="Optional monitor includes supply and connection to a compatible recorder. HDMI/mouse are included only where the approved monitor configuration says so; not assumed here.">
                  <select className={selectClass} value={monitor} onChange={(e) => setMonitor(e.target.value)}>{t.monitorOptions.map((label, i) => <option value={["0", "19.5", "21.5", "24", "27"][i]} key={label}>{label}{i > 0 ? ` — ${money(CCTV_PRICING.monitors[Number([0,19.5,21.5,24,27][i]) as keyof typeof CCTV_PRICING.monitors])}` : ""}</option>)}</select>
                </Field>
                <Field label={t.devices} help={t.noteFirstFree}>
                  <input className={inputClass} type="number" min={1} max={20} value={devices} onChange={(e) => setDevices(Math.max(1, Math.min(20, Number(e.target.value) || 1)))} />
                </Field>
              </div>
              {!isWireless && <Field label={t.extraCable} help={t.includedAllowance}><input className={inputClass} type="number" min={0} max={2000} value={extraCable} onChange={(e) => setExtraCable(Math.max(0, Math.min(2000, Number(e.target.value) || 0)))} /></Field>}
              <Field label={t.casing} help="Standard included casing is not billed twice. Extra casing uses the selected size; minimum additional charge RM80/job.">
                <div className="grid gap-3 sm:grid-cols-2"><select className={selectClass} value={casingSize} onChange={(e) => setCasingSize(e.target.value as keyof typeof CCTV_PRICING.pvc.perMetre)}>{Object.entries(CCTV_PRICING.pvc.perMetre).map(([size, price]) => <option key={size} value={size}>{size.replace("x", " × ")} mm — RM{price}/m</option>)}</select><input className={inputClass} type="number" min={0} max={2000} value={casingMetres} onChange={(e) => setCasingMetres(Math.max(0, Math.min(2000, Number(e.target.value) || 0)))} placeholder={t.casingMetres} /></div>
              </Field>
              {!isWireless && <Field label={t.hacking} help="Charge = MAX(RM300, total metres × RM35). Painting, extensive plaster repair and structural cutting are excluded; never cut beams/columns without engineering approval."><input className={inputClass} type="number" min={0} max={1000} value={hackingMetres} onChange={(e) => setHackingMetres(Math.max(0, Math.min(1000, Number(e.target.value) || 0)))} placeholder={t.hackingMetres} /></Field>}
            </div>
          </details>

          <details className="group rounded-2xl border border-slate-200 bg-white">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 [&::-webkit-details-marker]:hidden">
              <span>{t.recorderAndAccessories}</span><span aria-hidden="true" className="text-lg text-sky-700 transition group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-4 border-t border-slate-100 p-4">
              {!isWireless && <div className="grid gap-3 sm:grid-cols-2">
                <Field label={t.hdd} help="Suggested capacity only; actual retention depends on resolution, frame rate, compression, recording schedule, motion detection and camera count. NVR compatibility must be checked.">
                  <select className={selectClass} value={selectedHdd} onChange={(e) => setHdd(Number(e.target.value))}><option value="0">{t.none}{isFixedPackage ? ` — ${standardHdd}TB included` : ""}</option>{Object.entries(CCTV_PRICING.hdd).map(([capacity, price]) => <option key={capacity} value={capacity}>{capacity}TB — RM{price}{isFixedPackage && Number(capacity) <= Number(standardHdd) ? " (within package allowance)" : ""}</option>)}</select>
                </Field>
                <Field label={t.nvr} help={t.nvrGuide}>
                  <select className={selectClass} value={accessories.nvr8Channel ? "nvr8Channel" : accessories.nvr16Channel ? "nvr16Channel" : accessories.nvr4Channel ? "nvr4Channel" : ""} onChange={(e) => { const key = e.target.value as keyof typeof CCTV_PRICING.accessories; setAccessories((p) => { const n = { ...p }; delete n.nvr4Channel; delete n.nvr8Channel; delete n.nvr16Channel; if (e.target.value) n[key] = 1; return n; }); }} disabled={isWireless || isFixedPackage}>
                    <option value="">{isFixedPackage ? "Compatible NVR included" : t.none}</option>{Object.entries(t.accessoriesLabels).filter(([key]) => ["nvr4Channel", "nvr8Channel", "nvr16Channel"].includes(key)).map(([key, label]) => <option key={key} value={key}>{label} — RM{ACCESSORY_PRICE[key as keyof typeof CCTV_PRICING.accessories]}</option>)}
                  </select>
                </Field>
              </div>}
              <Field label={t.accessories} help="Counts are optional; package-included NVR and included mouse are not charged again.">
                <div className="grid gap-2 sm:grid-cols-2">{ACCESSORY_KEYS.filter((key) => !(isFixedPackage && ["nvr4Channel", "nvr8Channel", "nvr16Channel"].includes(key))).map((key) => <label key={key} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2 text-sm"><span className="flex items-center gap-2"><input type="checkbox" checked={Boolean(accessories[key])} onChange={() => toggleAccessory(key)} />{t.accessoriesLabels[key]}</span><span className="shrink-0 text-slate-600">{key.endsWith("From") || key === "upsFrom" ? `from RM${ACCESSORY_PRICE[key]}` : `RM${ACCESSORY_PRICE[key]}`}</span></label>)}</div>
              </Field>
            </div>
          </details>

          <details className="group rounded-2xl border border-slate-200 bg-white">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 [&::-webkit-details-marker]:hidden">
              <span>{t.labour}</span><span aria-hidden="true" className="text-lg text-sky-700 transition group-open:rotate-45">+</span>
            </summary>
            <div className="border-t border-slate-100 p-4">
              <Field label={t.labour} help={isFixedPackage ? t.noDouble : "Wired existing/new installation and wireless mounting/setup are alternatives, not cumulative for the same camera."}>
                {isFixedPackage ? <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">{t.noDouble}</p> : <div className="grid gap-2 sm:grid-cols-2">{LABOUR_KEYS.map((key) => {
                  const isWireItem = key === "wiredExistingCablePerCamera" || key === "wiredNewInstallationPerCamera";
                  const isWifiItem = key === "wirelessMountingPerCamera" || key === "wirelessMountingAndSetupPerCamera";
                  if ((isWireItem && isWireless) || (isWifiItem && !isWireless)) return null;
                  const rate = CCTV_PRICING.labour[key];
                  const priceLabel = typeof rate === "number" ? `RM${rate}${key.includes("PerCamera") ? "/camera" : ""}` : `RM${rate.min}–${rate.max}/camera`;
                  return <label key={key} className="flex items-start gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm"><input type="checkbox" className="mt-1" checked={Boolean(labour[key])} onChange={() => toggleLabour(key)} /><span>{t.labourLabels[key]} <span className="block text-xs text-slate-500">{priceLabel}</span></span></label>;
                })}</div>}
              </Field>
            </div>
          </details>
        </div>

        <aside className="order-1 h-fit rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 xl:sticky xl:top-24 xl:order-2">
          <h3 className="text-base font-bold text-slate-900">{t.estimate}</h3>
          <div className="mt-3 flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <span className="text-sm font-semibold text-slate-600">{t.total}</span>
            <span className={`text-right text-xl font-extrabold ${fixedTotal === null ? "text-amber-900" : "text-sky-900"}`}>{fixedTotal !== null ? money(fixedTotal) : t.custom}</span>
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <Row label={`${selectedSystemLabel} · ${brandLabel} · ${resolution.toUpperCase()} · ${cameras} ${t.cameraCountUnit}`} value={packageResult.amount !== null && !customerSupplied ? money(packageResult.amount) : t.custom} />
            {hddUpgrade > 0 && <Row label={`${selectedHdd}TB HDD ${isFixedPackage ? "upgrade" : "selected"}`} value={money(hddUpgrade)} />}
            {monitorPrice > 0 && <Row label={`${monitor} inch monitor`} value={money(monitorPrice)} />}
            {mobileCost > 0 && <Row label={`Additional mobile setup (${devices - 1} device(s))`} value={money(mobileCost)} />}
            {extraCable > 0 && <Row label={`Extra copper CAT6 (${extraCable}m × RM10)`} value={money(cableCost)} />}
            {casingMetres > 0 && <Row label={`Extra PVC casing (${casingSize}, ${casingMetres}m; RM80 minimum)`} value={money(casingCost)} />}
            {hackingMetres > 0 && <Row label={`Concealed wiring (${hackingMetres}m; MAX(RM300, m × RM35))`} value={money(hackingCost)} />}
            {laborLines.map((line) => <Row key={line.key} label={line.label + (line.quote ? " (starting amount; subject to inspection)" : "")} value={money(line.amount)} />)}
            {accessoryLines.map((line) => <Row key={line.key} label={`${line.label} × ${line.qty}`} value={money(line.amount)} />)}
            {fixedTotal === null && <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{customReason || t.customText} Known selected priced items only: {money(knownSubtotal)}. This is not a complete system quotation.</p>}
          </div>
          {isFixedPackage && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-xs leading-5 text-emerald-900">{t.includedPackage}: {includedItems.join("; ")}.</p>}
          <details className="mt-4 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <summary className="cursor-pointer text-xs font-bold text-slate-700">{t.advancedOptions}: {t.conditions}</summary>
            <div className="mt-3 space-y-3 text-xs leading-5 text-slate-700">
              <ScopeList title={t.included} items={includedItems} />
              <ScopeList title={t.excluded} items={excludedItems} />
              <div><h4 className="font-bold text-slate-900">{t.requirements}</h4><p className="mt-1">Customer-supplied devices must be compatible and functional. Access to a working network/power supply and necessary building/condominium permission is the customer's responsibility.</p></div>
              <div><h4 className="font-bold text-slate-900">{t.conditions}</h4><p className="mt-1">Package price: fixed only for the listed configuration; equipment model and stock are confirmed before order. Add-ons and site-dependent items are separately listed. HDD days are not guaranteed. Hardware warranty follows the manufacturer's terms; any workmanship coverage and duration must be stated in the confirmed written quote.</p></div>
              <p>{t.noteFirstFree} {t.setupNote}</p>
              <p>{t.disclaimer}</p>
            </div>
          </details>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#128C7E] focus:outline-none focus:ring-4 focus:ring-emerald-300"><MessageCircle className="h-4 w-4" />{t.quote}</a>
        </aside>
      </div>
    </section>
  );
}

const selectClass = "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-100";
const inputClass = selectClass;
function Field({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) { return <fieldset className="min-w-0"><legend className="text-sm font-semibold text-slate-900">{label}</legend>{children}{help && <p className="mt-1.5 text-xs leading-5 text-slate-500">{help}</p>}</fieldset>; }
function Choice({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) { return <button type="button" onClick={onClick} aria-pressed={selected} className={`rounded-xl border px-3 py-3 text-left text-sm font-semibold transition ${selected ? "border-sky-700 bg-sky-50 text-sky-900 ring-2 ring-sky-100" : "border-slate-200 bg-white text-slate-700 hover:border-sky-300"}`}>{label}</button>; }
function Row({ label, value }: { label: string; value: string }) { return <div className="flex justify-between gap-3"><span className="text-slate-600">{label}</span><span className="shrink-0 text-right font-medium text-slate-900">{value}</span></div>; }
function ScopeList({ title, items }: { title: string; items: string[] }) { return <div><h4 className="font-bold text-slate-900">{title}</h4><ul className="mt-1 list-disc space-y-1 pl-4">{items.map((item) => <li key={item}>{item}</li>)}</ul></div>; }
