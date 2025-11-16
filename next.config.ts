import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
       {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },

       {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com",
      },
       {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "assets.stickpng.com",
      },

      {
        protocol: "https",
        hostname: "cdn.iconscout.com",
      },

      {
        protocol: "https",
        hostname: "play-lh.googleusercontent.com",
      },

       {
        protocol: "https",
        hostname: "images.sftcdn.net",
      },

      {
        protocol: "https",
        hostname: "i0.wp.com",
      },

        {
        protocol: "https",
        hostname: "gem365.ca",
      },
    ],
  },
};

export default nextConfig;
