/** @type {import('next').NextConfig} */
import type { NextConfig } from "next";
import { basePath } from "./lib/site-path";

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: {
    unoptimized: true,
  },

  turbopack: {
    root: __dirname,
  },
  /* config options here */
};

export default nextConfig;
