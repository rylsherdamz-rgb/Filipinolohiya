import type { NextConfig } from "next";

/* GitHub Pages serves the site from /Filipinolohiya; the Pages workflow sets PAGES_BASE_PATH.
   Vercel and local builds serve it from the root. */
const base = process.env.PAGES_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath: base,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base },
};

export default config;
