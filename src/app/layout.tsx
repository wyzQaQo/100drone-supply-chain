import type { Metadata } from "next";
import "./globals.css";

/**
 * 根布局仅透传 children，实际的 <html lang dir> 由 app/[locale]/layout.tsx 按当前语种输出，
 * 确保包括阿拉伯语 dir="rtl" 在内的全部海外语种具备合法语言声明。
 */
export const metadata: Metadata = {
  title: "100UAV — Industrial UAV & Payload Manufacturer",
  description:
    "Direct industrial UAV manufacturer building tethered drone power stations, wind & solar NDT payloads, carbon-fiber airframes, and 5-axis CNC subsystems in-house.",
  keywords: [
    "industrial UAV manufacturer",
    "tethered UAV ground power station manufacturer",
    "wind turbine NDT drone payload",
    "carbon fiber drone airframe factory",
    "OEM UAV manufacturer",
  ].join(", "),
  openGraph: {
    title: "100UAV — Industrial UAV & Payload Manufacturer",
    description:
      "Direct industrial UAV manufacturer building tethered drone power stations, wind & solar NDT payloads, and carbon-fiber airframes in-house.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
