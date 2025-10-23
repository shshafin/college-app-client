/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000", // port specify korte hobe jodi localhost:5000 use koro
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
