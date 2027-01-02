import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/blog/shenzhen-drone-ecosystem",
        destination: "/blog/vertical-uav-manufacturing-architecture",
        permanent: true,
      },
      {
        source: "/:locale(de|es|fr|pt|ar|ru)/blog/shenzhen-drone-ecosystem",
        destination: "/:locale/blog/vertical-uav-manufacturing-architecture",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
