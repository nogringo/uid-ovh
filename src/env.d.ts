/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_API_MODE?: string;
  readonly PUBLIC_API_BASE_URL?: string;
  readonly PUBLIC_ALIAS_DOMAIN?: string;
  readonly PUBLIC_FREE_MAX_ALIASES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Side-effect CSS imports from @fontsource packages (no bundled types).
declare module '@fontsource-variable/bricolage-grotesque';
declare module '@fontsource-variable/hanken-grotesk';
