export function assetPath(path) {
  return (process.env.GITHUB_PAGES_BASE_PATH || "") + path;
}
