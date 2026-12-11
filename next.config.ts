import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Case studies used to live at /projects/<slug>.html; keep old links working.
      { source: "/projects/:slug.html", destination: "/projects/:slug", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Old Nuvera image paths, kept from the previous vercel.json.
      { source: "/public/projects/nuvera/:file*", destination: "/assets/images/nuvera/:file*" },
    ];
  },
};

export default nextConfig;
