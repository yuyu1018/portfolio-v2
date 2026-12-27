const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** サイト内のパスに公開先のベースパスを付ける。外部URLはそのまま返す。 */
export function url(path = "/"): string {
  if (/^[a-z]+:/i.test(path) || path.startsWith("#")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${base}/` : `${base}${normalized}`;
}

export const isExternal = (href: string) => /^https?:\/\//i.test(href);
