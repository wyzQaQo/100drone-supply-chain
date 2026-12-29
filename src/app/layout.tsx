import type { Metadata } from "next";
import "./globals.css";

/**
 * 根布局仅透传 children，实际的 <html lang dir> 由 app/[locale]/layout.tsx 按当前语种输出，
 * 确保包括阿拉伯语 dir="rtl" 在内的全部海外语种具备合法语言声明。
 */
export const metadata: Metadata = {
  title: "100UAV — Industrial UAV Supply Chain Partner",
  description:
    "China UAV manufacturing partner for tethered drone power stations, wind & solar NDT payloads, components, and quality control.",
  keywords: [
    "China UAV supply chain",
    "tethered UAV ground power station",
    "wind turbine NDT drone payload",
    "drone components sourcing",
    "UAV manufacturing partner China",
  ].join(", "),
  openGraph: {
    title: "100UAV — Industrial UAV Supply Chain Partner",
    description:
      "China UAV manufacturing partner for tethered drone power stations, wind & solar NDT payloads, and industrial components.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
