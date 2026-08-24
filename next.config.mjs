/**
 * `GITHUB_PAGES=true` switches on the static export used by the Pages workflow.
 * `BASE_PATH=/repo-name` is required when the site is served from a project
 * subpath (https://user.github.io/repo-name) rather than a domain root.
 * Neither is set during `next dev` or a Vercel build, so both behave as before.
 *
 * @type {import('next').NextConfig}
 */
const isStaticExport = process.env.GITHUB_PAGES === 'true'
const basePath = process.env.BASE_PATH ?? ''

const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isStaticExport && {
    output: 'export',
    basePath,
    assetPrefix: basePath || undefined,
    trailingSlash: true,
  }),
}

export default nextConfig
