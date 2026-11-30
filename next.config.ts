import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  // Keep these heavy server-only packages out of the Next.js webpack bundle.
  // pdfjs-dist is used for PDF text extraction in /api/resume/import.
  // mammoth is used for DOCX extraction.
  serverExternalPackages: ["@prisma/client", "pdfjs-dist", "mammoth"],
  // Permanent (308) redirects for merged articles, so their search rankings move to the kept URL.
  async redirects() {
    return [
      {
        source: "/fr/careers/combien-chomeurs-belgique-2026",
        destination: "/fr/careers/chomage-belgique-2026-taux-statistiques-mesures",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
