import type { NextConfig } from "next";

const nextConfig = {
  trailingSlash: true,       // biar link /about jadi /about/index.html (penting!)
  output: 'export',        // enable static export (replaces `next export`)
  images: {
    unoptimized: true        // karena static export tidak support Next/Image optimization
  }
}

module.exports = nextConfig