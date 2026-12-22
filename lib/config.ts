// Canonical production origin is independent of request host and preview URLs.
export const siteOrigin = "https://rowadlaw.sa";

export function mayIndex(env: NodeJS.ProcessEnv = process.env) {
  return env.NODE_ENV === "production" &&
    env.ROWAD_ALLOW_INDEXING === "true" &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === "production");
}
