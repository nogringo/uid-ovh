// Runtime config sourced from PUBLIC_* env vars (inlined at build time by Vite).
const env = import.meta.env;

export const config = {
  // 'mock' = local in-browser fake backend (default, so the dashboard works
  // without a server). 'live' = the real nmail-api alias endpoints.
  apiMode: (env.PUBLIC_API_MODE ?? 'mock') as 'mock' | 'live',

  // Base URL the browser uses for /aliases. Empty = same-origin: in production
  // uid.ovh serves the site AND reverse-proxies /aliases to nmail-api, so the
  // request Host is uid.ovh (the alias domain nmail-api keys on).
  apiBase: (env.PUBLIC_API_BASE_URL ?? '').replace(/\/$/, ''),

  // The domain aliases live on. Must match the Host that serves /aliases.
  aliasDomain: env.PUBLIC_ALIAS_DOMAIN ?? 'uid.ovh',

  // Informational free-plan cap shown in the UI; the real limit is server-side.
  freeMaxAliases: Number(env.PUBLIC_FREE_MAX_ALIASES ?? 10),
};

/** Absolute origin used to build NIP-98 `u` URLs (apiBase, else this origin). */
export function apiOrigin(): string {
  if (config.apiBase) return config.apiBase;
  if (typeof window !== 'undefined') return window.location.origin;
  return `https://${config.aliasDomain}`;
}
