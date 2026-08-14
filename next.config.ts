import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /*
     * The photographs came out of the design bundle already recompressed
     * (0.64–1.6 bits/pixel). Next 16 defaults `qualities` to [75], so every
     * one was being re-encoded a second time on top of that — generation loss
     * stacked on generation loss, worst in skies and snow. 90 is allowed here
     * and used on the large, full-bleed images.
     */
    qualities: [75, 90],

    /*
     * AVIF first: on photographs it holds fine detail far better than WebP or
     * JPEG at the same file size, which matters most for exactly the mushy
     * gradients these sources suffer from. WebP is the fallback for browsers
     * without AVIF support.
     */
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
