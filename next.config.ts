import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    // 构建时忽略ESLint错误
    ignoreDuringBuilds: true,
  },

  // Vercel 部署配置
  output: 'standalone', // 使用独立部署模式
  trailingSlash: false,
  compress: true,
  
  // 图片优化配置
  images: {
    unoptimized: false,
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // API 路由配置
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'prisma']
  },

  // 禁用生产构建缓存（避免超过 Cloudflare 25MB 限制）
  generateBuildId: async () => {
    return 'build-' + Date.now();
  },

  // 开发环境配置
  reactStrictMode: true,
  webpack: (config, { dev, isServer }) => {
    // 如果是 Vercel 部署，禁用某些优化
    if (process.env.VERCEL) {
      // Vercel 特定配置
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    if (dev) {
      // 禁用 webpack 的热模块替换（如果需要）
      config.watchOptions = {
        ignored: ['**/*'], // 忽略所有文件变化
      };
    }

    return config;
  },

  // 环境变量配置
  env: {
    CUSTOM_KEY: 'my-value',
  },

  // Vercel Edge Functions 支持
  async rewrites() {
    return [
      {
        source: '/api/socket/:path*',
        destination: '/api/socket/:path*',
      },
    ];
  },

  // Headers 配置
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
