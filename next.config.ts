import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O create-next-app (Next 16.5) liga por defeito cacheComponents e partialPrefetching.
  // Ficam desligados para a app funcionar como nas aulas (Next 16.0): com eles ligados,
  // o `new Date()` do layout.tsx (ano no footer) faz falhar o build.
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
