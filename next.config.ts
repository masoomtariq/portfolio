/** @type {import('next').NextConfig} */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },

  turbopack: {
    root: __dirname,
  },
  /* config options here */
};

export default nextConfig;
