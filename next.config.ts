import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:locale(en|fr|es)/login", destination: "/login", permanent: false },
      { source: "/:locale(en|fr|es)/signup", destination: "/signup", permanent: false },
      { source: "/:locale(en|fr|es)/admin/login", destination: "/admin/login", permanent: false },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);