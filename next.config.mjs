/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve AVIF where supported (smaller than WebP), falling back to WebP
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Scroll-sequence frames never change between deploys of the same name
        source: "/sequence-webp/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
