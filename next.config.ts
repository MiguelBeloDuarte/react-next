import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O create-next-app (Next 16.5) liga por defeito cacheComponents e partialPrefetching.
  // Ficam desligados para a app funcionar como nas aulas (Next 16.0): com eles ligados,
  // o `new Date()` do layout.tsx (ano no footer) faz falhar o build.
  images: {
    // imagens externas permitidas no componente Image: as dos produtos da API DEISIshop
    // (remotePatterns substitui o `domains` dos slides, que está obsoleto desde o Next 14)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "deisishop.pw.deisi.ulusofona.pt",
        pathname: "/media/**",
      },
    ],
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
