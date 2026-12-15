/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/McCloud-Website',
  assetPrefix: '/McCloud-Website/',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;