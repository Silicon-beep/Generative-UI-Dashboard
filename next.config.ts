import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        'localhost:3000',
        'super-duper-meme-r6x9xv5qq7jcgrj-3000.app.github.dev',
      ],
    },
  },
};

export default nextConfig;
