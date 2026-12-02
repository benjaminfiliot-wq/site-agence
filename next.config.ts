import type { NextConfig } from "next";

// Site statique (output: "export") -> deploiement gratuit sur GitHub Pages, Vercel ou n'importe quel hebergeur.
// PAGES_BASE_PATH est fourni par le workflow GitHub Pages (ex. "/site-agence"), vide en local et sur Vercel.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
