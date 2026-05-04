import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactCompiler: true,
};

const withNextIntl = createNextIntlPlugin({
  requestConfig: "./src/i18n/lib/request.ts",
});
export default withNextIntl(nextConfig);
