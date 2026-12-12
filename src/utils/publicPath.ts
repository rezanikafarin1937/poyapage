
export function publicPath(path: string) {
  return `/poyapage${path.startsWith("/") ? path : `/${path}`}`;
}
