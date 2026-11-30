/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const upstream = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/+$/, "");
    return [{ source: "/api/backend/:path*", destination: `${upstream}/:path*` }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
