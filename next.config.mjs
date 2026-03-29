/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // VERY IMPORTANT for static export
  },
};

export default nextConfig;