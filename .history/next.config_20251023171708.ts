/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/uploads/**",
      },
      // Production backend example
      {
        protocol: "https",
        hostname: "your-production-backend.com",
        pathname: "/uploads/**",
      },
    ],
  },
};

module.exports = nextConfig;
