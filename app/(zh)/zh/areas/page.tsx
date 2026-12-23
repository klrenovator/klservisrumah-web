import { buildMetadata } from "@/lib/seo-meta";
import { LocalizedAreaDirectory } from "@/components/sections/localized-area-directory";

export const metadata = buildMetadata({
  title: "吉隆坡、雪兰莪与布城空调及 CCTV 服务地区",
  description: "查看吉隆坡、雪兰莪和布城目前的空调服务与 CCTV 安装覆盖地区。预约前请确认具体地址和服务可用性。",
  path: "/zh/areas",
  languageUrls: { en: "/areas", ms: "/ms/areas", zh: "/zh/areas" },
  ogLocale: "zh_MY",
  ogAlternateLocales: ["en_MY", "ms_MY"],
});

export default function ChineseAreasDirectoryPage() {
  return <LocalizedAreaDirectory locale="zh" />;
}
