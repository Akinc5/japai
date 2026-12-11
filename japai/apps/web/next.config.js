/** @type {import('next').NextConfig} */
const backend = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : "https://japai.onrender.com")).replace(/\/+$/, "");

const nextConfig = {
  async rewrites() {
    return [{ source: "/backend/:path*", destination: backend + "/:path*" }];
  },
  // Keep existing non-critical lint/type exclusions until legacy modules are checked.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

module.exports = nextConfig;
