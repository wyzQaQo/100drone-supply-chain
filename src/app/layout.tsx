import type { Metadata } from "next";
import "./globals.css";

/**
 * The document shell lives in app/[locale]/layout.tsx, which is the only
 * layout that knows the active locale. Rendering <html lang="en"> here made
 * every localized route (/ru, /ar, /es, /fr, /pt) declare itself English to
 * crawlers, and Arabic never received dir="rtl".
 */
export const metadata: Metadata = {
  title: "100Drone — China UAV Supply Chain Partner",
  description:
    "Access China's complete UAV manufacturing ecosystem through a single partner. Components, engineering, sourcing, and quality control for global drone programs.",
  keywords: [
    "China UAV supply chain",
    "drone components sourcing",
    "UAV manufacturing partner China",
    "drone parts supplier",
  ].join(", "),
  openGraph: {
    title: "100Drone — China UAV Supply Chain Partner",
    description:
      "One Contact. Thousands of Chinese UAV Suppliers. Connecting global drone programs with China's manufacturing ecosystem.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
