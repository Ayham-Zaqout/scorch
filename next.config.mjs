/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const defaultUpstream = process.env.NODE_ENV === "production"
      ? "https://scorch-backend.onrender.com"
      : "http://localhost:5000";
    const upstream = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || defaultUpstream).replace(/\/+$/, "");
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
