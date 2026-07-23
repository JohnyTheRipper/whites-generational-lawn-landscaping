export const basePath = (() => {
  const value = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return value && value !== "/" ? value.replace(/\/$/, "") : "";
})();

export function assetPath(path: string) {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
