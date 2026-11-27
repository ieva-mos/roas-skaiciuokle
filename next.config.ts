import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Angliški ir be lietuviškų raidžių adresai → lietuviški puslapiai (308, nuolatinis)
  redirects() {
    return [
      { source: "/calculator", destination: "/skaiciuokle", permanent: true },
      // naršyklė siunčia „/skaičiuoklė“ užkoduotą (UTF-8)
      { source: "/ska%C4%8Diuokl%C4%97", destination: "/skaiciuokle", permanent: true },
      { source: "/pricing", destination: "/kainos", permanent: true },
      { source: "/success", destination: "/sekme", permanent: true },
    ];
  },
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
