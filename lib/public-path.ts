const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

export const publicBasePath =
  configuredBasePath && configuredBasePath !== "/"
    ? `/${configuredBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

export function publicAssetPath(pathname: string) {
  if (!pathname.startsWith("/")) {
    return pathname;
  }

  return `${publicBasePath}${pathname}`;
}
