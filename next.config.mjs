/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  webpack(config, { dev }) {
    if (dev) {
      config.watchOptions = {
        ...(config.watchOptions ?? {}),
        ignored: ["**/.pnpm-store/**", "**/.next-cache/**"]
      };
    }

    return config;
  }
};

export default nextConfig;
