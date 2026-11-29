const pagesBasePath = process.env.GITHUB_PAGES_BASE_PATH;

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  poweredByHeader: false,
  devIndicators: false,
  ...(pagesBasePath && {
    basePath: pagesBasePath,
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    turbopack: { root: process.env.GITHUB_PAGES_PROJECT_ROOT },
  }),
};

export default nextConfig;
