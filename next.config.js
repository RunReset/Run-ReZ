/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Ikke stopp produksjonsbuild selv om det finnes ESLint-feil
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Ikke stopp produksjonsbuild selv om det finnes TS-feil
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
