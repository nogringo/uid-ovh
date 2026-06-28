import { ui, defaultLang, languages, type Lang, type UiKey } from './ui';

/** Extract the active locale from a URL pathname. EN has no prefix; FR is /fr/... */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg in languages) return seg as Lang;
  return defaultLang;
}

/** Returns a translate function with {placeholder} interpolation and EN fallback. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey, vars?: Record<string, string | number>): string {
    const dict = ui[lang] as Record<string, string>;
    const fallback = ui[defaultLang] as Record<string, string>;
    let str = dict[key] ?? fallback[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  };
}

/**
 * Localize an internal path for the given locale.
 * EN: returned as-is. FR: prefixed with /fr. Always starts with "/".
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return `/${lang}${clean === '/' ? '' : clean}`;
}

/** Strip the locale prefix from a path, returning the canonical EN path. */
export function unlocalizePath(pathname: string): string {
  const [, seg, ...rest] = pathname.split('/');
  if (seg in languages && seg !== defaultLang) {
    return '/' + rest.join('/');
  }
  return pathname;
}

export { languages, defaultLang, type Lang };
