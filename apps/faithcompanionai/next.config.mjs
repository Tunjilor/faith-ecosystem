/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Keep build-time-only packages out of the Vercel Function bundles.
    // Every function was shipping ~34 MB of sharp/libvips native binaries
    // (sharp is a devDependency used only by scripts/*.mjs; Vercel's image
    // optimization does not run sharp inside our functions), plus the Prisma
    // CLI and its engines package, which are only needed at build time.
    // The Prisma query engine in node_modules/.prisma/client is NOT excluded.
    outputFileTracingExcludes: {
      "*": [
        "node_modules/sharp/**",
        "node_modules/@img/**",
        "node_modules/prisma/**",
        "node_modules/@prisma/engines/**",
        "node_modules/typescript/**",
        "node_modules/@swc/core*/**",
        "node_modules/esbuild/**",
        "node_modules/@esbuild/**",
      ],
    },
  },
};
export default nextConfig;
