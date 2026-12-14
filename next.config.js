/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  images: {
    // Static export: no resizing server. image-loader.js picks the -800 / -1200 copy
    // of a photo (made beside each one in public/images) for the visitor's screen.
    loader: "custom",
    loaderFile: "./image-loader.js",
    deviceSizes: [640, 800, 1080, 1200, 1600, 2048],
  },
};

module.exports = nextConfig;