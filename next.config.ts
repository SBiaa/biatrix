import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  async redirects() {
    return [
      // A antiga página de tiragens agora é o catálogo completo.
      { source: "/servicos", destination: "/leituras", permanent: false },
    ];
  },
};

export default nextConfig;
