import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "plus.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com", // Good to add as well for standard Unsplash photos
            },
        ],
    },
};

export default nextConfig;
