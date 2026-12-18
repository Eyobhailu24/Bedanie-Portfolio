const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const siteUrl = configuredUrl?.replace(/\/$/, "");
export const metadataBase = new URL(siteUrl || "http://localhost:3000");
