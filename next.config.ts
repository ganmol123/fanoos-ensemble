import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to `out/` for GitHub Pages.
// cacheComponents / partialPrefetching are not supported with `output: 'export'`.
const nextConfig: NextConfig = {
  output: "export",
  // Each route is written as `gallery/index.html`, so `/gallery` works on any static
  // host (it redirects to `/gallery/`). Without it the export has both `gallery.html`
  // and a `gallery/` folder of prefetch data, and GitHub Pages doesn't document which
  // of the two it serves for `/gallery`.
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false, // keeps the dev badge out of screenshot comparisons
};

export default nextConfig;
