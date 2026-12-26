/** @type {import('next').NextConfig} */
const nextConfig = {
  // Đặt /demo/shoes khi deploy sau kat-solutions.net; để trống khi chạy ở máy.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "**" },
    ],
  },
};

export default nextConfig;
