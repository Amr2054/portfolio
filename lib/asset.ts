/**
 * Prefixes a public/ asset path with the deployment base path.
 *
 * Next only rewrites `basePath` for routed links and optimized images. Plain
 * `<a href>` and `next/image` with `unoptimized: true` are left untouched, so
 * every reference into public/ must go through this helper or it 404s when the
 * site is served from a subpath (https://user.github.io/repo-name).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function asset(path: string) {
  return `${basePath}${path}`
}
