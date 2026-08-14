import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first — the hero photograph is the LCP element on every viewport,
    // and AVIF lands it roughly 30% smaller than WebP at the same quality.
    formats: ["image/avif", "image/webp"],
    // Next 16 only honours qualities declared here. 68 is for large
    // photographic heroes where the saving is worth more than the last few
    // percent of fidelity; 75 stays the default everywhere else.
    qualities: [68, 75],
  },
};

export default nextConfig;
